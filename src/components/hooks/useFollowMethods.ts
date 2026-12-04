import React from 'react'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {type LogEvents} from '#/lib/statsig/statsig'
import {sanitizeDisplayName} from '#/lib/strings/display-names'
import {logger} from '#/logger'
import {type Shadow} from '#/state/cache/types'
import {useProfileFollowMutationQueue} from '#/state/queries/profile'
import {useRequireAuth} from '#/state/session'
import * as Toast from '#/view/com/util/Toast'
import {useConfirmUnfollow} from '#/components/dialogs/UnfollowConfirm'
import type * as bsky from '#/types/bsky'

export function useFollowMethods({
  profile,
  logContext,
}: {
  profile: Shadow<bsky.profile.AnyProfileView>
  logContext: LogEvents['profile:follow']['logContext'] &
    LogEvents['profile:unfollow']['logContext']
}) {
  const {_} = useLingui()
  const requireAuth = useRequireAuth()
  const [queueFollow, queueUnfollow] = useProfileFollowMutationQueue(
    profile,
    logContext,
  )
  const confirmUnfollow = useConfirmUnfollow()

  const follow = React.useCallback(() => {
    requireAuth(async () => {
      try {
        await queueFollow()
      } catch (e: any) {
        logger.error(`useFollowMethods: failed to follow`, {message: String(e)})
        if (e?.name !== 'AbortError') {
          Toast.show(_(msg`An issue occurred, please try again.`), 'xmark')
        }
      }
    })
  }, [_, queueFollow, requireAuth])

  const unfollow = React.useCallback(() => {
    confirmUnfollow(
      sanitizeDisplayName(profile.displayName || profile.handle),
      () =>
        requireAuth(async () => {
          try {
            await queueUnfollow()
          } catch (e: any) {
            logger.error(`useFollowMethods: failed to unfollow`, {
              message: String(e),
            })
            if (e?.name !== 'AbortError') {
              Toast.show(_(msg`An issue occurred, please try again.`), 'xmark')
            }
          }
        }),
    )
  }, [
    _,
    queueUnfollow,
    requireAuth,
    confirmUnfollow,
    profile.displayName,
    profile.handle,
  ])

  return {
    follow,
    unfollow,
  }
}
