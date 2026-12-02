'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Modal from '@/components/common/Modal/Modal';
import Button from '@/components/common/Button/Button';
import { useFilterStore } from '@/store/useFilterStore';
import type {
  EngineType,
  TransmissionType,
  VehicleForm,
} from '@/types/camper';
import css from './CamperQuizModal.module.css';

interface CamperQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface QuizAnswers {
  engine?: EngineType;
  form?: VehicleForm;
  transmission?: TransmissionType;
}

type QuizStep =
  | {
      key: 'engine';
      question: string;
      options: { label: string; value: EngineType }[];
    }
  | {
      key: 'form';
      question: string;
      options: { label: string; value: VehicleForm }[];
    }
  | {
      key: 'transmission';
      question: string;
      options: { label: string; value: TransmissionType }[];
    };

const QUIZ_STEPS: QuizStep[] = [
  {
    key: 'engine',
    question: 'Твоя улюблена тварина',
    options: [
      { label: 'Черепаха', value: 'hybrid' },
      { label: 'Гепард', value: 'petrol' },
    ],
  },
  {
    key: 'form',
    question: 'Твоя улюблена страва',
    options: [
      { label: 'Чипси', value: 'panel_van' },
      {
        label:
          'Анчоуси, томлені у власному соку, під соусом "Аврора" з ніжною сметаною, мигдалевим праліне та ароматним кропом',
        value: 'integrated',
      },
    ],
  },
  {
    key: 'transmission',
    question: 'Твоя улюблена операційна система',
    options: [
      { label: 'Віндоус', value: 'automatic' },
      { label: 'Лінукс', value: 'manual' },
    ],
  },
];

const ENGINE_DETAILS: Record<
  Extract<EngineType, 'hybrid' | 'petrol'>,
  { label: string; joke: string }
> = {
  hybrid: {
    label: 'Hybrid',
    joke: 'Гібридний двигун у стилі черепахи: тихо шелестить по трасі, не палить зайвого і дозволяє встигнути на кожен захід сонця.',
  },
  petrol: {
    label: 'Petrol',
    joke: 'Бензиновий звір із характером гепарда: бере старт швидше, ніж ти встигаєш пристебнути термос із кавою.',
  },
};

const FORM_DETAILS: Record<
  Extract<VehicleForm, 'panel_van' | 'integrated'>,
  { label: string; archetype: string; joke: string }
> = {
  panel_van: {
    label: 'Panel Van',
    archetype: 'Кочовий чипсо-круїзер',
    joke: 'Кузов Panel Van — маневрений і без зайвого пафосу: ідеально паркується біля моря, поки ти відкриваєш чергову пачку чипсів.',
  },
  integrated: {
    label: 'Integrated',
    archetype: 'Мішленівський лайнер на колесах',
    joke: 'Кузов Integrated — справжній мобільний палац, де запечені анчоуси з пудрою алмонда і укропом смакують як у високій кухні.',
  },
};

const TRANSMISSION_DETAILS: Record<
  TransmissionType,
  { label: string; joke: string }
> = {
  automatic: {
    label: 'Automatic',
    joke: 'Автоматична коробка (Віндоус-едішн): натиснув «Поїхали» — і все працює без конфігураційних файлів.',
  },
  manual: {
    label: 'Manual',
    joke: 'Механіка (Лінукс-едішн): повний root-доступ до кожної передачі, щоб відчувати дорогу на рівні ядра.',
  },
};

function QuizContent({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const setFilters = useFilterStore((state) => state.setFilters);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});

  const totalSteps = QUIZ_STEPS.length;
  const isSummaryStep = stepIndex >= totalSteps;
  const currentStep = QUIZ_STEPS[stepIndex];

  const handleSelectOption = (
    key: QuizStep['key'],
    value: EngineType | VehicleForm | TransmissionType
  ) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStepIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
  };

  const handleShowInCatalog = () => {
    const { form, engine, transmission } = answers;
    if (!form || !engine || !transmission) return;

    setFilters({
      location: '',
      form,
      engine,
      transmission,
    });
    onClose();
    router.push('/catalog');
  };

  const selectedEngine =
    answers.engine === 'hybrid' || answers.engine === 'petrol'
      ? ENGINE_DETAILS[answers.engine]
      : null;
  const selectedForm =
    answers.form === 'panel_van' || answers.form === 'integrated'
      ? FORM_DETAILS[answers.form]
      : null;
  const selectedTransmission = answers.transmission
    ? TRANSMISSION_DETAILS[answers.transmission]
    : null;

  return (
    <div className={css.container}>
      <header className={css.header}>
        <h2 id="camper-quiz-title" className={css.title}>
          Вибери камперс саме для тебе!
        </h2>
        {!isSummaryStep && (
          <p className={css.progress}>
            Крок {stepIndex + 1} з {totalSteps}
          </p>
        )}
      </header>

      <div className={css.progressTrack} aria-hidden="true">
        <div
          className={css.progressFill}
          style={{
            width: `${((isSummaryStep ? totalSteps : stepIndex + 1) / totalSteps) * 100}%`,
          }}
        />
      </div>

      {!isSummaryStep && currentStep && (
        <div className={css.questionBlock}>
          <h3 className={css.question}>{currentStep.question}</h3>
          <div className={css.options}>
            {currentStep.options.map((option) => (
              <button
                key={option.value}
                type="button"
                className={css.optionBtn}
                onClick={() =>
                  handleSelectOption(currentStep.key, option.value)
                }
              >
                {option.label}
              </button>
            ))}
          </div>
          {stepIndex > 0 && (
            <div className={css.navRow}>
              <button
                type="button"
                className={css.textBtn}
                onClick={handleBack}
              >
                ← Назад
              </button>
            </div>
          )}
        </div>
      )}

      {isSummaryStep &&
        selectedEngine &&
        selectedForm &&
        selectedTransmission && (
          <div className={css.summaryBlock}>
            <p className={css.badgeLabel}>Твій вердикт</p>
            <h3 className={css.archetype}>{selectedForm.archetype}</h3>

            <ul className={css.specBadges}>
              <li className={css.specBadge}>{selectedForm.label}</li>
              <li className={css.specBadge}>{selectedEngine.label}</li>
              <li className={css.specBadge}>{selectedTransmission.label}</li>
            </ul>

            <div className={css.jokeList}>
              <p className={css.jokeText}>{selectedEngine.joke}</p>
              <p className={css.jokeText}>{selectedForm.joke}</p>
              <p className={css.jokeText}>{selectedTransmission.joke}</p>
            </div>

            <div className={css.summaryActions}>
              <Button
                type="button"
                className={css.catalogBtn}
                onClick={handleShowInCatalog}
              >
                Показати в каталозі
              </Button>
              <button
                type="button"
                className={css.textBtn}
                onClick={handleRestart}
              >
                Пройти квіз ще раз
              </button>
            </div>
          </div>
        )}
    </div>
  );
}

export default function CamperQuizModal({
  isOpen,
  onClose,
}: CamperQuizModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy="camper-quiz-title"
    >
      {isOpen ? <QuizContent onClose={onClose} /> : null}
    </Modal>
  );
}
