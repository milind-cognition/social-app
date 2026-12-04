import {useCallback} from 'react'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {useGlobalDialogsControlContext} from '#/components/dialogs/Context'
import * as Prompt from '#/components/Prompt'

export type UnfollowConfirmDialogState = {
  displayName: string
  onConfirm: () => void
}

export function useConfirmUnfollow() {
  const {unfollowConfirmDialogControl} = useGlobalDialogsControlContext()
  const open = unfollowConfirmDialogControl.open
  return useCallback(
    (displayName: string, onConfirm: () => void) => {
      open({displayName, onConfirm})
    },
    [open],
  )
}

export function UnfollowConfirmDialog() {
  const {_} = useLingui()
  const {unfollowConfirmDialogControl} = useGlobalDialogsControlContext()
  const value = unfollowConfirmDialogControl.value

  return (
    <Prompt.Basic
      control={unfollowConfirmDialogControl.control}
      title={_(msg`Unfollow ${value?.displayName ?? ''}?`)}
      description={_(
        msg`Their posts will no longer appear in your Following feed. You can follow them again at any time.`,
      )}
      confirmButtonCta={_(msg`Unfollow`)}
      confirmButtonColor="negative"
      onConfirm={() => value?.onConfirm()}
    />
  )
}
