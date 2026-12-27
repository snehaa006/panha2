import type { ComponentProps } from 'react'
import type { Profile } from '@/lib/types'

interface ProfilePhotoProps extends ComponentProps<'img'> {
  profile: Profile
}

/** The small version of a portrait, for lists. Falls back to the original where no small one was made. */
export default function ProfilePhoto({ profile, ...props }: ProfilePhotoProps) {
  const original = profile.avatar_url ?? '/assets/person.png'
  return (
    <img
      src={`/media-avatars/small/${profile.slug}.webp`}
      width={560}
      height={560}
      onError={({ currentTarget }) => {
        if (!currentTarget.src.endsWith(original)) currentTarget.src = original
      }}
      {...props}
    />
  )
}
