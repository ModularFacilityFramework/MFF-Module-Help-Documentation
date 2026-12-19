## common
- setup: Settings for the CCP4 Cloud installation. Staff only.

## setup
- lastrun: Last run: the first box of the Setup page, with the Apply button next to the state and date. It shows the state, name and date of the latest run and its live log, including the full output of npm. A run started by Update, Roll back, Apply or Update scripts shows here at once.
- places: Where the module keeps its files and where today's setup is read from. Import copies it into MFF.
- scripts: The setup scripts from CCP4 that MFF keeps its own copy of.
- patch: The facility's one change to the scripts (a restart stops everything, then starts it). In place means it is on the current copy.
- ccp4cloud: The version of CCP4 Cloud that is installed on the server.
- versions: Update or roll back CCP4 Cloud itself. CCP4's own 'CCP4 Cloud Remote' program needs the server to be the same version as it.
- settings: Every value of the setup, saved in MFF. Nothing is live until you press Apply.
- folders: The folders CCP4 Cloud users can browse. $LOGIN becomes the person's own login.
- apply: The button in the Last run box. It writes the configuration from the saved settings and restarts CCP4 Cloud. Everybody is signed out of CCP4 Cloud.
