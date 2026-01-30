"""
輪郭検出による背景除去スクリプト
彩度マップと連結成分分析を使用して被写体を特定し、背景を透明化する

使用方法:
    python remove_background.py <image_path> [more_paths...]

引数:
    image_path: 処理対象の画像ファイルパス（PNG形式推奨）
"""

import cv2
import numpy as np
import os
import sys

def remove_background_contour(image_path, saturation_threshold=30):
    """
    輪郭検出アプローチで背景を除去する
    
    Args:
        image_path: 画像ファイルのパス
        saturation_threshold: 彩度の閾値（これ以上を被写体とみなす）
    """
    filename = os.path.basename(image_path)
    
    # onyxはスキップ（既に透明な画像として扱う）
    if 'onyx' in filename.lower():
        print(f"Skipping {filename} (preserved name)")
        return
        
    print(f"Processing {filename}...")
    
    # 画像読み込み（BGRA形式）
    img = cv2.imread(image_path, cv2.IMREAD_UNCHANGED)
    if img is None:
        print(f"  Error: Could not load {image_path}")
        return
    
    # アルファチャンネルがなければ追加
    if img.shape[2] == 3:
        img = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA)
    
    height, width = img.shape[:2]
    
    # BGRからHSVへ変換（彩度を取得するため）
    bgr = img[:, :, :3]
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    saturation = hsv[:, :, 1]  # 彩度チャンネル (S)
    value = hsv[:, :, 2]       # 明度チャンネル (V)
    
    # 被写体マスク：
    # 1. 彩度が高い（色がついている）= 被写体
    # 2. 明度が非常に低い（黒い輪郭線）= 被写体の一部
    subject_mask = saturation > saturation_threshold
    black_outline = (value < 30)
    subject_mask = subject_mask | black_outline
    
    # マスクを uint8 に変換
    mask = subject_mask.astype(np.uint8) * 255
    
    # ノイズ除去：小さな孤立点を消す（モルフォロジー Open）
    kernel = np.ones((3, 3), np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel, iterations=1)
    
    # 穴埋め：被写体内部の小さな隙間を埋める（モルフォロジー Close）
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel, iterations=2)
    
    # 連結成分分析：最大の連結領域を被写体とする
    num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(mask, connectivity=8)
    
    if num_labels <= 1:
        print(f"  Warning: No subject found in {filename}")
        return
    
    # ラベル0は背景なので、それ以外で最大の領域を探す
    largest_label = 1
    largest_area = 0
    for i in range(1, num_labels):
        area = stats[i, cv2.CC_STAT_AREA]
        if area > largest_area:
            largest_area = area
            largest_label = i
    
    # 最大領域のみを含むマスクを作成
    final_mask = (labels == largest_label).astype(np.uint8) * 255
    
    # 輪郭を取得して、内部を塗りつぶす（穴を完全に埋める）
    contours, _ = cv2.findContours(final_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    filled_mask = np.zeros_like(final_mask)
    cv2.drawContours(filled_mask, contours, -1, 255, thickness=cv2.FILLED)
    
    # 元のマスクとORをとる（輪郭の内側で抜けた部分を補完）
    final_mask = cv2.bitwise_or(final_mask, filled_mask)
    
    # アルファチャンネルに適用：マスク外を透明に
    alpha = img[:, :, 3].copy()
    alpha[final_mask == 0] = 0
    img[:, :, 3] = alpha
    
    # 保存
    cv2.imwrite(image_path, img)
    
    print(f"  Contours found: {len(contours)}")
    print(f"  Subject area: {largest_area} pixels")
    print(f"  Saved {image_path}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python remove_background.py <image_path> [more_paths...]")
        print("Example: python remove_background.py sprite1.png sprite2.png")
        sys.exit(1)
        
    for path in sys.argv[1:]:
        remove_background_contour(path)
