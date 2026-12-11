import { Volume2, VolumeX } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";
import { Button } from "../../Button/index.js";
import { artboard, launchGrid } from "./constants/gameConfig.js";
import { useFooterLogoGame } from "./useFooterLogoGame.js";

const launcherStyle = {
  "--launch-columns": launchGrid.columns,
  "--launch-rows": launchGrid.rows,
  "--launch-logo-height-ratio": artboard.height / artboard.width,
};

export function FooterLogoGame() {
  const { t } = useTranslation();
  const { refs, pieces, registerPiece, bite, soundEnabled, toggleSound } =
    useFooterLogoGame();
  const SoundIcon = soundEnabled ? Volume2 : VolumeX;

  return (
    <div
      className="footer-logo-game"
      style={launcherStyle}
      ref={refs.game}
      role="region"
      aria-label={t("game.region")}
      tabIndex={-1}
    >
      <div className="container">
        <div className="footer-game-controls" data-footer-protected>
          <h2 className="display">
            <Trans i18nKey="game.prompt" components={{ accent: <span className="text-cyan" /> }} />
          </h2>
          <p className="lead secondary-text">{t("game.subtitle")}</p>
        </div>
        <div className="footer-play-area">
          <div
            className="footer-logo-launch"
            ref={refs.launch}
            aria-hidden="true"
          />
          <div className="footer-logo-stage" ref={refs.stage}>
            {pieces.map(({ id, color, art, bitesLeft }) => (
              <button
                key={id}
                className="footer-logo-piece"
                type="button"
                data-color={color}
                ref={(node) => {
                  registerPiece(id, node);
                }}
                aria-label={t("game.piece", {
                  number: id + 1,
                  count: bitesLeft,
                })}
                onClick={() => bite(id)}
              >
                <span
                  className="footer-logo-art"
                  style={{ "--logo-mask": `url("${art.mask}")` }}
                  aria-hidden="true"
                >
                  <img
                    src={art.src}
                    width={artboard.width}
                    height={artboard.height}
                    alt=""
                    draggable={false}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
        <Button
          className="button footer-sound-toggle"
          type="button"
          aria-pressed={soundEnabled}
          aria-label={t("game.sound")}
          data-footer-protected
          onClick={toggleSound}
        >
          <SoundIcon aria-hidden="true" focusable="false" />
        </Button>
      </div>
    </div>
  );
}
