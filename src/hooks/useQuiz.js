import { useReducer } from 'react'
import { QUIZ_LENGTH } from '../data/quiz.js'

function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Draws QUIZ_LENGTH random questions and shuffles their answers. Each option records whether it is correct. */
function buildDeck(questions) {
  return shuffle(questions).slice(0, QUIZ_LENGTH).map((q) => ({
    ...q,
    options: shuffle(
      q.options.map((text, index) => ({ text, isCorrect: index === q.answer })),
    ),
  }))
}

const initialState = { phase: 'intro', deck: [], index: 0, selected: null, answers: [] }

function reducer(state, action) {
  switch (action.type) {
    case 'start':
      return { ...initialState, phase: 'playing', deck: action.deck }
    case 'answer': {
      if (state.selected !== null) return state // one attempt per question
      const question = state.deck[state.index]
      const correct = question.options[action.optionIndex].isCorrect
      return {
        ...state,
        selected: action.optionIndex,
        answers: [...state.answers, { question, correct }],
      }
    }
    case 'next': {
      if (state.selected === null) return state
      const isLast = state.index === state.deck.length - 1
      return isLast
        ? { ...state, phase: 'done' }
        : { ...state, index: state.index + 1, selected: null }
    }
    default:
      return state
  }
}

/** Quiz state: start, answer, next, and derived values such as the score. */
export default function useQuiz(questions) {
  const [state, dispatch] = useReducer(reducer, initialState)

  return {
    phase: state.phase,
    question: state.deck[state.index],
    number: state.index + 1,
    total: state.deck.length,
    selected: state.selected,
    answers: state.answers,
    score: state.answers.filter((a) => a.correct).length,
    isLast: state.index === state.deck.length - 1,
    start: () => dispatch({ type: 'start', deck: buildDeck(questions) }),
    answer: (optionIndex) => dispatch({ type: 'answer', optionIndex }),
    next: () => dispatch({ type: 'next' }),
  }
}
