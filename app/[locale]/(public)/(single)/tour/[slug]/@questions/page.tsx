'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/lib/shad/accordion';
import { IC_QuestionLight } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import style from './questtions.module.scss';

type Props = {};

const Question = (props: Props) => {
  const t = useTranslations('page.home.questions');
  const keys = ['item1', 'item2', 'item3'] as const;
  return (
    <div className="flex w-full flex-col items-start justify-start gap-2">
      <h4>سوالات متداول</h4>
      <div className="flex w-full items-center justify-start gap-2">
        <Accordion type="single" collapsible className={style.accordion}>
          {keys.map(key => (
            <AccordionItem key={key} value={key} className={style.small}>
              <div>
                <AccordionTrigger>
                  <div className="flex gap-2">
                    <IC_QuestionLight
                      width={32}
                      height={32}
                      className="!m-0 !bg-base-primary-1.5 !p-0 !text-base-primary-7"
                    />
                    <h6>{t(`questions.${key}.question` as any)}</h6>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p>{t(`questions.${key}.answer` as any)}</p>
                </AccordionContent>
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default Question;
