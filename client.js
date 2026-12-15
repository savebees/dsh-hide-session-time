/**
 * Client half of the Hide session timestamps bundle.
 *
 * A session row marks only its relative-time label with the `timestamp`
 * class. Pending-interaction labels share the same box but do not get that
 * class, so this rule leaves status text and pin markers untouched.
 */
window.__ModuleLoader__.load({
  id: 'dsh-hide-session-time',
  factory() {
    return {
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.dshPlugin = 'dsh-hide-session-time'
          style.textContent = [
            '[data-row-key^="session:"] [class*="_timestamp"] {',
            '  display: none !important;',
            '}',
          ].join('\n')
          document.head.append(style)
          return () => style.remove()
        }, 'hide-session-time: sidebar row timestamps')
      },
    }
  },
})
