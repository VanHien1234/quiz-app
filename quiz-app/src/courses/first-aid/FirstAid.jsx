import '../../styles/quiz.css'

const COURSE_TITLE = 'First Aid Quiz'
const HTML_SRC = `${import.meta.env.BASE_URL}first-aid-quiz.html`

export default function FirstAid({ onExit }) {
  return (
    <div className="html-course">
      <header className="html-course__bar">
        <button type="button" className="back-link" onClick={onExit}>
          ← Tất cả môn học
        </button>
        <h1 className="html-course__title">{COURSE_TITLE}</h1>
      </header>
      <iframe
        className="html-course__frame"
        title={COURSE_TITLE}
        src={HTML_SRC}
      />
    </div>
  )
}
