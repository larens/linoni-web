import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ScenarioMedia from './ScenarioMedia';
import ScenarioBlock from './ScenarioBlock';
import { getScenario, scenarios } from '../../data/scenarios';

const scenario = getScenario('approve')!;

describe('场景界面示意（B5–B8）', () => {
  it('每个场景都有 4:5 摄影与一张重绘的界面卡', () => {
    scenarios.forEach((item) => {
      expect(item.photo.jpg1200).toMatch(/^\/assets\/scenes\/s\d\//);
      expect(item.mock).toBeTruthy();
    });
  });

  it('界面卡点开后能放大查看，标题说明这是界面示意', () => {
    render(
      <MemoryRouter>
        <ScenarioMedia scenario={scenario} />
      </MemoryRouter>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /放大查看界面示意/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/界面示意 · 动手/)).toBeInTheDocument();
  });

  it('首页场景块带中文示意标注，不出现「截图」', () => {
    render(
      <MemoryRouter>
        <ScenarioBlock scenario={scenario} />
      </MemoryRouter>,
    );
    expect(screen.getByText('界面示意 · 由设计系统重绘')).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/截图/);
  });
});
