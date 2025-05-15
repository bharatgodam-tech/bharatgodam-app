import React, { useState } from "react";
import { View, Text } from "react-native";
import { useTranslation } from "react-i18next";
import Svg, { Path, Text as SvgText } from "react-native-svg";

const TOTAL_WIDTH = 307;
const HEIGHT = 14;

function Or(props) {
  const { t } = useTranslation();
  const orText = t("or");

  const [textWidth, setTextWidth] = useState(0);

  const padding = 10; // Padding between text and lines
  const lineY = 7;

  const sideLineWidth = (TOTAL_WIDTH - textWidth - 2 * padding) / 2;

  return (
    <View style={{ width: TOTAL_WIDTH, height: HEIGHT, alignItems: "center" }}>
      {/* Hidden Text to measure width */}
      <Text
        style={{ position: "absolute", opacity: 0, fontSize: 16 }}
        onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
      >
        {orText}
      </Text>

      {textWidth > 0 && (
        <Svg
          width={TOTAL_WIDTH}
          height={HEIGHT}
          viewBox={`0 0 ${TOTAL_WIDTH} ${HEIGHT}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          {...props}
        >
          {/* Left Line */}
          <Path
            stroke="#A8A8A8"
            strokeWidth={1}
            d={`M0 ${lineY} H${sideLineWidth}`}
          />

          {/* Text */}
          <SvgText
            x={TOTAL_WIDTH / 2}
            y={lineY + 1} // slightly adjusted for vertical center
            fill="#000"
            fontSize="16"
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            {orText}
          </SvgText>

          {/* Right Line */}
          <Path
            stroke="#A8A8A8"
            strokeWidth={1}
            d={`M${sideLineWidth + textWidth + 2 * padding} ${lineY} H${TOTAL_WIDTH}`}
          />
        </Svg>
      )}
    </View>
  );
}

export default Or;
