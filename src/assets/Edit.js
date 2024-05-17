import * as React from "react"
import Svg, { Path } from "react-native-svg"

function Edit(props) {
  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M10.593 2.032a2.386 2.386 0 113.374 3.373L13.372 6 9.998 2.626l.595-.594zM9.29 3.333L2.626 10a2.07 2.07 0 00-.55.985l-.73 3.068a.5.5 0 00.602.602l3.067-.73a2.07 2.07 0 00.985-.55l6.665-6.667-3.374-3.374z"
        fill="#0038FF"
      />
    </Svg>
  )
}

export default Edit