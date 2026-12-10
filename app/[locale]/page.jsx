import Survey from '../../components/layout.js'

export default async function SurveyPage({ params }) {
  const { locale } = await params
  return <Survey locale={locale} />
}
