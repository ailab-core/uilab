import { useId } from "react";

const UI_PATH =
  "M73.472 194.304C49.5787 194.304 31.3173 187.989 18.688 175.36C6.22934 162.731 0 144.213 0 119.808V22.528C0 18.2613 1.024 15.104 3.072 13.056C5.29067 10.8373 8.36267 9.728 12.288 9.728C16.2133 9.728 19.2853 10.8373 21.504 13.056C23.7227 15.104 24.832 18.2613 24.832 22.528V119.04C24.832 136.96 28.928 150.357 37.12 159.232C45.4827 168.107 57.6 172.544 73.472 172.544C105.899 172.544 122.112 154.709 122.112 119.04V22.528C122.112 18.2613 123.221 15.104 125.44 13.056C127.659 10.8373 130.731 9.728 134.656 9.728C138.581 9.728 141.568 10.8373 143.616 13.056C145.664 15.104 146.688 18.2613 146.688 22.528V119.808C146.688 144.213 140.459 162.731 128 175.36C115.712 187.989 97.536 194.304 73.472 194.304ZM226.418 193.792C222.493 193.792 219.421 192.683 217.202 190.464C215.154 188.245 214.13 185.088 214.13 180.992V22.528C214.13 18.2613 215.154 15.104 217.202 13.056C219.421 10.8373 222.493 9.728 226.418 9.728C230.343 9.728 233.415 10.8373 235.634 13.056C237.853 15.104 238.962 18.2613 238.962 22.528V180.992C238.962 189.525 234.781 193.792 226.418 193.792Z";

/**
 * UILab wordmark: "UI" letterforms plus the flask mark. Everything is painted
 * with `currentColor`, so it follows the text color in light and dark themes.
 * The flask is the raster mark from `/assets/uilab-mark.png`, applied as an
 * alpha mask.
 */
export function UILabLogo(props: React.ComponentProps<"svg">) {
  // useId output can contain characters that are awkward inside url(#…).
  const maskId = `uilab-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 485 200"
      fill="currentColor"
      role="img"
      aria-label="UILab"
      {...props}
    >
      <mask id={maskId} style={{ maskType: "alpha" }}>
        <image
          href="/assets/uilab-mark.png"
          x="284.776"
          width="200"
          height="200"
        />
      </mask>
      <path d={UI_PATH} />
      <rect x="284.776" width="200" height="200" mask={`url(#${maskId})`} />
    </svg>
  );
}
