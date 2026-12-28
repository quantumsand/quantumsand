import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Workbook } from '@fortune-sheet/react'
import "@fortune-sheet/react/dist/index.css"

import cell from "../../cell";

export default function Peers() {
  return (
    <div className="peers">
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="sync-content"
          id="sync-header"
        >
          <Typography component="span">Sync</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ paddingTop: 2, paddingBottom: 2 }}>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" color="success">
                Sync Now
              </Button>
              <Button variant="outlined" color="error">
                Stop
              </Button>
            </Stack>
          </Box>
          <Typography component="span">
            {"It is highly recommended to keep your device connected to its power adapter when syncing/updating \
            Quantum Sand via decentralised peer-to-peer Quantum Sand Sync."}
          </Typography>

        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="trusted-keys-content"
          id="trusted-keys-header"
        >
          <Typography component="span">Trusted Keys</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Manage trusted keys for automatic decentralised peer-to-peer syncing.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <div
      style={{
        width: "100%",
        height: "300px"
      }}
      >
        <Workbook data={[cell]} onOp={console.log} />
      </div>

    </div>
  );
}
