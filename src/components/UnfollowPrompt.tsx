import {type GestureResponderEvent} from 'react-native'
import {type ModerationUI} from '@atproto/api'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {sanitizeDisplayName} from '#/lib/strings/display-names'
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
  profile: Pick<bsky.profile.AnyProfileView, 'displayName' | 'handle'>
  moderation?: ModerationUI
  onConfirm: (e: GestureResponderEvent) => void
}) {
  const {_} = useLingui()
  const name =
    sanitizeDisplayName(profile.displayName || profile.handle, moderation) ||
    profile.handle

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
