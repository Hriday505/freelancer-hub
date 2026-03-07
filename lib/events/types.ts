export type EventMini = {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string | null;
  location: string | null;
};

export type EventResponse = {
  sucess: boolean;
  events?: EventMini[];
  event?: EventMini[];
  message?: string;
};
