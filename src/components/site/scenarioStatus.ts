import { createContext, useContext } from 'react';

// 首页滚动时把「当前时刻」上报给导航，用于显示场景高亮。
export type ScenarioStatus = {
  activeTime: string | null;
  setActiveTime: (time: string | null) => void;
};

export const ScenarioStatusContext = createContext<ScenarioStatus>({
  activeTime: null,
  setActiveTime: () => {},
});

export const useScenarioStatus = () => useContext(ScenarioStatusContext);
