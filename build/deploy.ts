import { execFileSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const BRANCH = 'gh-pages'
const index = resolve('node_modules/.deploy-index')

/** A separate index, so publishing never touches the working copy or its staged files. */
const git = (...args: Array<string>): string =>
  execFileSync('git', ['-c', 'core.autocrlf=false', ...args], {
    encoding: 'utf8',
    env: { ...process.env, GIT_INDEX_FILE: index }
  }).trim()

// Tells GitHub Pages to serve the files as they are.
writeFileSync('dist/.nojekyll', '')
rmSync(index, { force: true })

git('--work-tree=dist', 'add', '--all', '--force', '.')
const tree = git('write-tree')
const source = git('rev-parse', '--short', 'HEAD')

const isPublished = git('ls-remote', '--heads', 'origin', BRANCH) !== ''
if (isPublished) git('fetch', '--quiet', 'origin', BRANCH)
const parent = isPublished ? ['-p', git('rev-parse', 'FETCH_HEAD')] : []

const commit = git('commit-tree', tree, ...parent, '-m', `deploy: publish ${source}`)
git('push', 'origin', `${commit}:refs/heads/${BRANCH}`)
rmSync(index, { force: true })
console.info(`published ${source} to ${BRANCH}`)
