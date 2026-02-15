/* eslint-disable react/no-unstable-nested-components */
import React, { useState } from 'react'

import { StarIcon } from '@chakra-ui/icons'
import { Box, Stack } from '@chakra-ui/react'

interface RatingProps {
  size: number
  icon: string
  scale: number
  fillColor: string
  strokeColor: string
  ratingHook: (value: number) => void
}

interface RatingButtonProps {
  idx: number
  fill: boolean
}

interface RatingIconProps {
  fill: boolean
}

const Rating = React.forwardRef(({ size, icon, scale, fillColor, strokeColor, ratingHook }: RatingProps, ref) => {
  const [rating, setRating] = useState(0)
  const buttons = []

  const onClick = (idx: number) => {
    if (!Number.isNaN(idx)) {
      // allow user to click first icon and set rating to zero if rating is already 1
      if (rating === 1 && idx === 1) {
        setRating(0)
        ratingHook(0)
      } else {
        setRating(idx)
        ratingHook(idx)
      }
    }
  }

  function RatingIcon({ fill }: RatingIconProps) {
    return (
      <StarIcon
        name={icon}
        color={fillColor}
        stroke={strokeColor}
        onClick={() => onClick}
        fillOpacity={fill ? '100%' : '0'}
      />
    )
  }

  function RatingButton({ idx, fill }: RatingButtonProps) {
    return (
      <Box
        as="button"
        aria-label={`Rate ${idx}`}
        height={`${size}px`}
        width={`${size * 0.8}px`}
        fontSize={`${size * 0.45}px`}
        mx={1}
        onClick={() => onClick(idx)}
        _focus={{ outline: 0 }}
      >
        <RatingIcon fill={fill} />
      </Box>
    )
  }

  for (let i = 1; i <= scale; i++) {
    buttons.push(<RatingButton key={i} idx={i} fill={i <= rating} />)
  }

  return (
    <Stack isInline mt={-7} mb={7} justify="center">
      <input name="rating" type="hidden" value={rating} />
      {buttons}
    </Stack>
  )
})

Rating.displayName = 'Rating'

export default Rating
