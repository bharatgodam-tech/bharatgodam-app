import * as React from "react"
import Svg, { Path } from "react-native-svg"

function Download(props) {
  return (
    <Svg
      width={17}
      height={17}
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M7.14 12.128a2 2 0 002.83 0l2.14-2.14a.667.667 0 00-.942-.941l-1.95 1.951L9.221.714a.667.667 0 00-1.333 0l-.006 10.271-1.94-1.938A.667.667 0 105 9.99l2.14 2.138z"
        fill="#0038FF"
      />
      <Path
        d="M15.889 10.715a.667.667 0 00-.667.667v2.666a.667.667 0 01-.666.667h-12a.667.667 0 01-.667-.667v-2.666a.667.667 0 10-1.333 0v2.666a2 2 0 002 2h12a2 2 0 002-2v-2.666a.667.667 0 00-.667-.667z"
        fill="#0038FF"
      />
    </Svg>
  )
}

export default Download
