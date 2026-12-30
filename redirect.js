// Any other old address: open the same one on marwandev.com. The admin pages lead to the home page.
const path = location.pathname.replace(/^\/Portfolio(?=\/|$)/i, '') || '/'
const target = /^\/admin(\/|$)/i.test(path) ? '/' : path + location.search + location.hash
location.replace('https://marwandev.com' + target)
