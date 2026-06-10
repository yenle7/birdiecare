import { useState, type ReactNode } from 'react'
import type { OnboardingInputs, DietFlag } from '../../types'
import DueDateStep from '../onboarding/DueDateStep'
import WeightsStep from '../onboarding/WeightsStep'
import HeightStep from '../onboarding/HeightStep'
import AgeStep from '../onboarding/AgeStep'
import ActivityLevelStep from '../onboarding/ActivityLevelStep'
import DietStep from '../onboarding/DietStep'
import B12Step from '../onboarding/B12Step'
import ComputeTargetsStep from '../onboarding/ComputeTargetsStep'

// Today's date as YYYY-MM-DD (40 weeks from now = approximate due date default)
const DEFAULT_DUE_DATE = (() => {
  const d = new Date()
  d.setDate(d.getDate() + 280) // ~40 weeks
  return d.toISOString().split('T')[0] as string
})()

type OnboardingRouterProps = {
  userId: string
  email: string
  onComplete: () => void
  /** If profile already has partial data, pre-fill it */
  initialInputs?: Partial<OnboardingInputs>
}

type StepId =
  | 'dueDate'
  | 'weights'
  | 'height'
  | 'age'
  | 'activity'
  | 'diet'
  | 'b12'
  | 'compute'

export default function OnboardingRouter({
  userId,
  email,
  onComplete,
  initialInputs,
}: OnboardingRouterProps) {
  const [inputs, setInputs] = useState<OnboardingInputs>({
    due_date: DEFAULT_DUE_DATE,
    pre_pregnancy_weight_lb: 140,
    current_weight_lb: 145,
    height_in: 64,  // 5'4" default
    age: 30,
    activity_level: 'sedentary',
    diet_flags: [],
    supplement_b12: null,
    ...initialInputs,
  })

  const [stepIndex, setStepIndex] = useState(0)

  // Steps are computed dynamically — B12 only shown for vegan users
  const isVegan = inputs.diet_flags.includes('vegan')
  const steps: StepId[] = [
    'dueDate',
    'weights',
    'height',
    'age',
    'activity',
    'diet',
    ...(isVegan ? ['b12' as const] : []),
    'compute',
  ]

  const currentStep = steps[stepIndex]
  // Dot progress: exclude 'compute' step from dots
  const visibleSteps = steps.filter(s => s !== 'compute') as Exclude<StepId, 'compute'>[]
  const currentDotStep = visibleSteps.indexOf(currentStep as Exclude<StepId, 'compute'>) + 1

  function update(partial: Partial<OnboardingInputs>) {
    setInputs(prev => ({ ...prev, ...partial }))
  }

  function next() {
    setStepIndex(prev => Math.min(prev + 1, steps.length - 1))
  }

  function back() {
    setStepIndex(prev => Math.max(prev - 1, 0))
  }

  // Re-compute steps when diet changes to handle vegan B12 insertion
  function handleDietChange(flags: DietFlag[]) {
    update({ diet_flags: flags })
    // If user deselects vegan while on B12 step, step back
    if (currentStep === 'b12' && !flags.includes('vegan')) {
      setStepIndex(prev => prev - 1)
    }
  }

  const stepProps = {
    inputs,
    onNext: next,
    onBack: back,
    totalSteps: visibleSteps.length,
    currentStep: currentDotStep,
  }

  const wrapper = (children: ReactNode) => (
    <div className="max-w-sm mx-auto min-h-dvh flex flex-col bg-sand">
      {children}
    </div>
  )

  switch (currentStep) {
    case 'dueDate':
      return wrapper(
        <DueDateStep
          {...stepProps}
          value={inputs.due_date}
          onChange={(v) => update({ due_date: v })}
          canGoBack={false}
        />,
      )
    case 'weights':
      return wrapper(
        <WeightsStep
          {...stepProps}
          preLb={inputs.pre_pregnancy_weight_lb}
          currLb={inputs.current_weight_lb}
          onChangePre={(v) => update({ pre_pregnancy_weight_lb: v })}
          onChangeCurr={(v) => update({ current_weight_lb: v })}
        />,
      )
    case 'height':
      return wrapper(
        <HeightStep
          {...stepProps}
          heightIn={inputs.height_in}
          onChange={(v) => update({ height_in: v })}
        />,
      )
    case 'age':
      return wrapper(
        <AgeStep
          {...stepProps}
          age={inputs.age}
          onChange={(v) => update({ age: v })}
        />,
      )
    case 'activity':
      return wrapper(
        <ActivityLevelStep
          {...stepProps}
          value={inputs.activity_level}
          onChange={(v) => update({ activity_level: v })}
        />,
      )
    case 'diet':
      return wrapper(
        <DietStep
          {...stepProps}
          flags={inputs.diet_flags}
          onChange={handleDietChange}
        />,
      )
    case 'b12':
      return wrapper(
        <B12Step
          {...stepProps}
          value={inputs.supplement_b12}
          onChange={(v) => update({ supplement_b12: v })}
        />,
      )
    case 'compute':
      return wrapper(
        <ComputeTargetsStep
          userId={userId}
          email={email}
          inputs={inputs}
          onComplete={onComplete}
        />,
      )
    default:
      return null
  }
}
