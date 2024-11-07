import * as React from "react"
import Svg, { Path } from "react-native-svg"

function Upload(props) {
  return (
    <Svg
      width={13}
      height={18}
      viewBox="0 0 13 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M12.208 1.652a.625.625 0 100-1.25L1.376.398a.625.625 0 100 1.25l10.833.004zM6.707 17.058l.085.006a.625.625 0 00.619-.54l.006-.085-.001-11.404 3.101 3.1c.222.222.57.242.814.06l.07-.06a.625.625 0 00.06-.814l-.06-.07-4.165-4.164a.625.625 0 00-.813-.06l-.07.06-4.17 4.164a.625.625 0 00.814.945l.07-.06L6.166 5.04v11.398c0 .317.236.578.54.62z"
        fill="#0038FF"
      />
    </Svg>
  )
}

export default Upload
