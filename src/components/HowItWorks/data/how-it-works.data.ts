export type HowStepItem = {
  id: number
  icon: string
  title: string
  text: string
}

export const howItWorksData = {
  title: 'Як це працює',
  subtitle: 'Від першої консультації до реалізації вашого задуму.',
  steps: [
    {
      id: 1,
      icon: '#request',
      title: 'Залишаєте заявку',
      text: 'Через форму або телефоном.',
    },
    {
      id: 2,
      icon: '#details',
      title: 'Уточнюємо деталі',
      text: 'Площа, стан поверхні та ваші побажання.',
    },
    {
      id: 3,
      icon: '#selection',
      title: 'Підбираємо рішення',
      text: '	Обираєте фактуру та колір.',
    },
    {
      id: 4,
      icon: '#installation',
      title: 'Реалізуєте задум',
      text: 'Працюєте з майстром або самостійно.',
    },
  ],
} satisfies {
  title: string
  subtitle: string
  steps: HowStepItem[]
}
