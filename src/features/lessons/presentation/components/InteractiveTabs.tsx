import { useState } from "react";
import type { TabsContent } from "@core/domain/entities/LessonContent";
import styles from "./InteractiveTabs.module.css";
import { cn } from "@shared/utils/cn";

interface InteractiveTabsProps {
  content: TabsContent;
}

export function InteractiveTabs({ content }: InteractiveTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = content.tabs[activeIndex];

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabList} role="tablist">
        {content.tabs.map((tab, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            className={cn(styles.tab, i === activeIndex && styles.tabActive)}
            onClick={() => setActiveIndex(i)}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div className={styles.panel} role="tabpanel">
        <p className={styles.panelContent}>{activeTab.content}</p>
      </div>
    </div>
  );
}
