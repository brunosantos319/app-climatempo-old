/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @flow
 */
export type AnalyticsTrackerData = {
  view?: string,
  key?: string,
  value?: string,
  segments?: {},
  user: {
    activated: Boolean,
    id: String,
  },
};
