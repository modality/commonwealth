import { useState } from "react";
import {
  IconButton,
  Alert,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Typography,
  Snackbar,
} from "@mui/material";
import { useToolContext } from "../context";
import { Close, ContentCopy } from "@mui/icons-material";

interface BaseCardProps {
  children: React.ReactNode;
  overline: string;
  title: string;
  subheader: string;
  clipboard: string;
  cardId: number;
  tint?: string;
}

export default function BaseCard({
  children,
  overline,
  title,
  subheader,
  clipboard,
  cardId,
  tint,
}: BaseCardProps) {
  const { dispatch } = useToolContext();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(clipboard);
      setCopied(true);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };
  const closeCopiedAlert = () => {
    setCopied(false);
  };
  const deleteCard = () => {
    dispatch({ type: "deleteCard", id: cardId });
  };

  const cardSx = {
    minHeight: 150,
    backgroundColor: "",
  };
  if (tint) {
    if (tint == "enemy") {
      cardSx.backgroundColor = "error.light";
    } else if (tint == "npc") {
      cardSx.backgroundColor = "info.light";
    } else if (tint == "holding") {
      cardSx.backgroundColor = "success.light";
    }
  }

  return (
    <>
      <Card sx={cardSx} elevation={2}>
        <CardHeader
          action={
            <IconButton aria-label="Delete" onClick={deleteCard}>
              <Close />
            </IconButton>
          }
          title={
            <>
              <Typography
                gutterBottom
                variant="overline"
                color="text.secondary"
              >
                {overline}
              </Typography>
              <Typography variant="h4" fontWeight="light" component="div">
                {title}
              </Typography>
            </>
          }
          subheader={subheader || undefined}
        />
        <CardContent sx={{ padding: "0 1em" }}>{children}</CardContent>
        <CardActions sx={{ justifyContent: "right" }}>
          <IconButton aria-label="Copy" onClick={copyToClipboard}>
            <ContentCopy />
          </IconButton>
        </CardActions>
      </Card>
      <Snackbar
        open={copied}
        autoHideDuration={2000}
        onClose={closeCopiedAlert}
      >
        <Alert
          onClose={closeCopiedAlert}
          severity="success"
          sx={{ width: "100%" }}
        >
          Copied to clipboard.
        </Alert>
      </Snackbar>
    </>
  );
}
