import { format, formatDistanceToNow, parseISO } from 'date-fns'

export function formatDateTime(dateString: string) {
  try {
    return format(new Date(dateString), 'yyyy-MM-dd HH:mm')
  }
  catch (err) {
    return ''
  }
}

export function formatRelativeTime(dateOrString: string | Date) {
  const date = dateOrString instanceof Date ? dateOrString : parseISO(dateOrString)

  if (date.toString() === 'Invalid Date') {
    // console.log(`parseISO('')`, parseISO(''))
    return 'Invalid Date'
  }

  // const locale = dateLocalePackages[userLocale.value] || enUS

  return formatDistanceToNow(date, {
    //   locale,
    addSuffix: true,
  })
}
