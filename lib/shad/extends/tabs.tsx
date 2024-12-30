import clsx from 'clsx';
import { ComponentPropsWithoutRef, ReactNode } from 'react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TabsTriggerClassic,
} from '../tabs';

type Props = {
  compact?: boolean;
  tabs: {
    title: string;
    i18n: string;
    content: ReactNode;
  }[];
} & ComponentPropsWithoutRef<typeof Tabs>;

const IvTabs = ({ tabs, compact = false, ...props }: Props) => {
  const TriggerComponent = compact ? TabsTriggerClassic : TabsTrigger;
  return (
    <Tabs {...props} dir="rtl">
      <TabsList
        className={clsx(
          'flex items-center gap-2 rounded-xl p-0.5',
          compact
            ? 'h-full flex-col border bg-white px-4 shadow-sm md:w-fit md:flex-row'
            : 'w-full'
        )}
      >
        {tabs.map(item => (
          <TriggerComponent
            value={item.title}
            key={item.title}
            className="h-full w-full rounded-xl shadow-lg"
          >
            {item.i18n}
          </TriggerComponent>
        ))}
      </TabsList>
      {tabs.map(item => (
        <TabsContent value={item.title} key={item.title}>
          {item.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default IvTabs;
