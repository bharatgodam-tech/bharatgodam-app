import * as React from "react"
import Svg, { Path } from "react-native-svg"

function Eye(props) {
  return (
    <Svg
      width={20}
      height={12}
      viewBox="0 0 20 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M9.998 4.005a4 4 0 110 8 4 4 0 010-8zm0 1.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm0-5.005c4.614 0 8.597 3.15 9.702 7.564a.75.75 0 11-1.456.365 8.503 8.503 0 00-16.493.004.75.75 0 01-1.455-.363A10.003 10.003 0 019.998.5z"
        fill="#212121"
      />
    </Svg>
  )
}

export default Eye
