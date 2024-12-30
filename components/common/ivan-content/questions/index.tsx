import { Media } from '@/util/configs/responsive';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/lib/shad/accordion';
import { useTranslations } from 'next-intl';
import style from './questtions.module.scss';
type Props = {};

const Questions = (props: Props) => {
  const t = useTranslations('page.home.questions');
  const keys = [
    'item1',
    'item2',
    'item3',
    'item4',
    'item5',
    'item6',
    'item7',
    'item8',
    'item9',
  ] as const;
  return (
    <div className={style.questions}>
      <h3
        dangerouslySetInnerHTML={{
          __html: t.markup('title', {
            important: chunks => `<b>${chunks}</b>`,
          }),
        }}
      />
      <Media greaterThanOrEqual="smp">
        <section className={style.section}>
          {keys.map(key => (
            <span key={key} className={style.span}>
              <h6>{t(`questions.${key}.question` as any)}</h6>
              <div className="text-link font-link">
                {t(`questions.${key}.answer` as any)}
              </div>
            </span>
          ))}
        </section>
      </Media>
      <Media lessThan="smp" className="w-full">
        <Accordion type="single" collapsible className={style.accordion}>
          {keys.map(key => (
            <AccordionItem key={key} value={key} className={style.small}>
              <div>
                <AccordionTrigger>
                  <p>{t(`questions.${key}.question` as any)}</p>
                </AccordionTrigger>
                <AccordionContent>
                  <p>{t(`questions.${key}.answer` as any)}</p>
                </AccordionContent>
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </Media>
    </div>
  );
};

export default Questions;
