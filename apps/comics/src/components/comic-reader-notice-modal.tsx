import { useBoolean } from "@hyse/ui-web";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useTranslation } from "react-i18next";

import type { ComicDirection } from "#/types/comics.ts";

export type ComicReaderNoticeModalProps = Readonly<{
  direction: ComicDirection;
}>;

export const ComicReaderNoticeModal = ({
  direction,
}: ComicReaderNoticeModalProps) => {
  const { t } = useTranslation();
  const [open, { setFalse: close }] = useBoolean(true);

  return (
    <Dialog
      open={open}
      aria-describedby="reader-notice-message"
      onKeyDown={(event) => event.stopPropagation()}
    >
      <DialogTitle>{t("reader.notice.title")}</DialogTitle>
      <DialogContent>
        <DialogContentText id="reader-notice-message">
          {t(`reader.notice.${direction}`)}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" color="secondary" onClick={close}>
          {t("reader.notice.confirm")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
