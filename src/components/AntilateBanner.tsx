import { useEffect, useState } from "react";
import { Alert, AlertTitle, Button, Typography } from "@mui/material";
import { useI18n } from "../hooks/useI18n";
import { antilateUrl } from "../constants";
import { dismissAntilateBanner, isAntilateBannerDismissed } from "../storage";
import antilateIcon from "../images/antilate-icon.svg";

export function AntilateBanner() {
  const { t, language } = useI18n();
  // null until the stored flag is read, so a dismissed banner never flashes.
  const [visible, setVisible] = useState<boolean | null>(null);

  useEffect(() => {
    isAntilateBannerDismissed().then((dismissed) => setVisible(!dismissed));
  }, []);

  if (!visible) return null;

  const onClose = () => {
    setVisible(false);
    dismissAntilateBanner();
  };

  return (
    <Alert
      severity="info"
      icon={
        <img
          src={chrome.runtime.getURL(antilateIcon)}
          alt="Antilate"
          width={36}
          height={36}
        />
      }
      onClose={onClose}
      slotProps={{ closeButton: { title: t("antilateBannerDismiss") } }}
      sx={{ mb: 2 }}
      data-testid="antilate-banner"
    >
      <AlertTitle>{t("antilateBannerTitle")}</AlertTitle>
      <Typography variant="body2">{t("antilateBannerBody")}</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        {t("antilateBannerReliability")}
      </Typography>
      <Button
        href={antilateUrl(language)}
        target="_blank"
        rel="noopener"
        size="small"
        sx={{ mt: 1, px: 0 }}
        data-testid="antilate-banner-link"
      >
        {t("antilateBannerCta")}
      </Button>
    </Alert>
  );
}
