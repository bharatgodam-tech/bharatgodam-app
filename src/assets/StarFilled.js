import * as React from "react"
import Svg, { Path } from "react-native-svg"

function StarFiled(props) {
  return (
    <Svg
      width={32}
      height={31}
      viewBox="0 0 32 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M16 1l4.635 9.39L31 11.905l-7.5 7.305 1.77 10.32L16 24.655 6.73 29.53 8.5 19.21 1 11.905l10.365-1.515L16 1z"
        fill="#0C447D"
        stroke="#0C447D"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default StarFiled
