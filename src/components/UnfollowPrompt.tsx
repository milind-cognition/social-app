import {useMemo} from 'react'
import {type GestureResponderEvent} from 'react-native'
import {moderateProfile, type ModerationUI} from '@atproto/api'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {sanitizeDisplayName} from '#/lib/strings/display-names'
import {useModerationOpts} from '#/state/preferences/moderation-opts'
import {type DialogOuterProps} from '#/components/Dialog'
import * as Prompt from '#/components/Prompt'
import type * as bsky from '#/types/bsky'

export function UnfollowPrompt({
  control,
  profile,
  moderation,
  onConfirm,
}: {
  control: DialogOuterProps['control']
  profile: bsky.profile.AnyProfileView | null
  moderation?: ModerationUI
  onConfirm: (e: GestureResponderEvent) => void
}) {
  const {_} = useLingui()
  const moderationOpts = useModerationOpts()
  const displayNameModeration = useMemo(() => {
    if (moderation) return moderation
    if (!profile || !moderationOpts) return undefined
    return moderateProfile(profile, moderationOpts).ui('displayName')
  }, [moderation, profile, moderationOpts])

  const name = profile
    ? sanitizeDisplayName(
        profile.displayName || profile.handle,
        displayNameModeration,
      ) || profile.handle
    : ''

  return (
    <Prompt.Basic
      control={control}
      title={_(msg`Unfollow ${name}?`)}
      description={_(
        msg`Their posts will no longer appear in your Following feed. You can follow them again at any time.`,
      )}
      onConfirm={onConfirm}
      confirmButtonCta={_(msg`Unfollow`)}
      confirmButtonColor="negative"
    />
  )
}
