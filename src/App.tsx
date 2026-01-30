import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Layout } from './components/Layout/Layout';
import { TitleScene } from './components/Scenes/TitleScene';
import { EggShopScene } from './components/Scenes/EggShopScene';
import { HatchingScene } from './components/Scenes/HatchingScene';
import { PlayingScene } from './components/Scenes/PlayingScene';
import { GameOverScene } from './components/Scenes/GameOverScene';
import { AlbumScene } from './components/Scenes/AlbumScene';
import { useGameLoop } from './hooks/useGameLoop';
import { usePersistence } from './hooks/usePersistence';

const GameContainer: React.FC = () => {
  const { state } = useGame();

  // Initialize Hooks
  useGameLoop();
  usePersistence();

  // Route Scene
  const renderScene = () => {
    switch (state.scene) {
      case 'title':
        return <TitleScene />;
      case 'egg':
        return <EggShopScene />;
      case 'hatching':
        return <HatchingScene />;
      case 'playing':
        return <PlayingScene />;
      case 'gameover':
        return <GameOverScene />;
      case 'album':
        return <AlbumScene />;
      default:
        return <div>Unknown Scene</div>;
    }
  };

  return (
    <Layout>
      {renderScene()}
    </Layout>
  );
};

function App() {
  return (
    <GameProvider>
      <GameContainer />
    </GameProvider>
  );
}

export default App;
