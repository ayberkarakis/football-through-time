import { useEffect } from 'react'

const SITE_NAME = 'Football Through Time'

/** Sets the browser tab title, e.g. "Timeline | Football Through Time". */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  }, [title])
}
