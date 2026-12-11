/** 改为 false 时，首页点击打字游戏只提示不可用，游戏路由也会回到首页。 */
export const GAMES_ENABLED = true

const NOTICE_KEY = 'kt:games-unavailable'

export function markGamesUnavailable() {
  sessionStorage.setItem(NOTICE_KEY, '1')
}

/** 读一次就清掉，避免回到首页时反复弹出。 */
export function takeGamesUnavailableNotice() {
  if (sessionStorage.getItem(NOTICE_KEY) !== '1') return false
  sessionStorage.removeItem(NOTICE_KEY)
  return true
}
