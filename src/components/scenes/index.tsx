import type { ReactNode } from 'react';
import { AiScene } from './AiScene';
import { BoardScene } from './BoardScene';
import { ErpScene } from './ErpScene';
import { MobileScene } from './MobileScene';
import { ShopScene } from './ShopScene';

const SCENES = { ai: AiScene, erp: ErpScene, ecommerce: ShopScene, webapp: BoardScene, mobile: MobileScene };
export type SceneName = keyof typeof SCENES;

export default function SceneSwitch({ name }: { name: SceneName }): ReactNode {
  const Scene = SCENES[name];
  return <Scene />;
}
