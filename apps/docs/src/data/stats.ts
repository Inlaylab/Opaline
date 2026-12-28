import { publicCount } from '../scripts/count'

// Read once per build, so a visitor's browser never calls GitHub or npm. The Pages workflow
// rebuilds daily and passes a token, since GitHub limits anonymous calls from shared machines.
const token = process.env.GITHUB_TOKEN
export const [STARS, DOWNLOADS] = await Promise.all([
  publicCount(
    'https://api.github.com/repos/Inlaylab/Opaline',
    'stargazers_count',
    token ? { Authorization: `Bearer ${token}` } : {},
  ),
  // The core only: the framework packages install it, so adding them would count twice.
  publicCount('https://api.npmjs.org/downloads/point/last-month/@inlaylab/opaline', 'downloads'),
])
