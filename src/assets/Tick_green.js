import * as React from "react"
import Svg, { Path } from "react-native-svg"

function Tick_green(props) {
  return (
    <Svg
      width={25}
      height={25}
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M5.086 13.837a.75.75 0 00-1.06 1.06l4.5 4.5a.75.75 0 001.06 0l11-11a.75.75 0 00-1.06-1.06l-10.47 10.47-3.97-3.97z"
        fill="#00A241"
      />
    </Svg>
  )
}

export default Tick_green
