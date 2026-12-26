# Deviations from the standard

**R13 Release Please makes the releases.**
Instead: Release Please makes the version releases (`vX.Y.Z`); besides them,
the workflow `yearly-pdf.yml` creates a release and tag named after the year
(`2028`) on 1 January, or for a given year when it is started by hand. Nobody
pushes a tag by hand, a year neither.
Reason: the project ships one calendar per year, and people look for the PDF by
its year; a version number says nothing about it.
Ends: permanent
Approved: 2026-12-26
