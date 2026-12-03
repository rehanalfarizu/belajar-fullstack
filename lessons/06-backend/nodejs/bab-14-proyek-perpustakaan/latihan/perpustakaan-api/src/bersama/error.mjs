export class ErrorHttp extends Error {
  constructor(status, pesan) {
    super(pesan);
    this.status = status;
  }
}
