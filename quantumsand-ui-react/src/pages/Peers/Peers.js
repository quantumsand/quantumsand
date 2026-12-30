import * as React from 'react';
import { useEffect } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import { FitAddon } from 'xterm-addon-fit';
import { Terminal } from 'xterm';
import "xterm/css/xterm.css";

import { Workbook } from '@fortune-sheet/react'
import "@fortune-sheet/react/dist/index.css"

import cell from "../../cell";

import "./Peers.css";

export default function Peers() {

  const syncNow = () => {
    console.log("Sync Now");
  }

  const stopSync = () => {
    console.log("Stop Sync");
  }

  const term = new Terminal({
    cursorBlink: true,
    scrollback: 10000,
    tabStopWidth: 10
  });
  // const searchAddon = new SearchAddon();
  const fitAddon = new FitAddon();

  useEffect(() => {
    // You can call any method in XTerm.js by using 'xterm xtermRef.current.terminal.[What you want to call]
    term.loadAddon(fitAddon);
    term.open(document.getElementById('peers-xterm-container'));
    fitAddon.fit();
    term.focus();
    // term.loadAddon(searchAddon);
    term.write('Initiated QuantumsandSync.p2p_ssh_git_sync\r\n')
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      term.write('git:// quantumsand/quantumsand; git pull\r\n')
    }, 4000);

    return () => clearInterval(intervalId); // This is important
  });

  return (
    <div className="peers">
      <Accordion defaultExpanded>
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
              <Button variant="contained" color="success"
                      onClick={() => { syncNow(); }}>
                Sync Now
              </Button>
              <Button variant="outlined" color="error"
                      onClick={() => { stopSync(); }}>
                Stop
              </Button>
            </Stack>
          </Box>
          <Box sx={{ paddingTop: 2, paddingBottom: 2 }}>
            <div id="peers-xterm-container" className="peers__terminal"></div>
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
