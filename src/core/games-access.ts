/** 恢复游戏中心时改为 true。路由和游戏页面都还在。 */
export const GAMES_ENABLED = false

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
