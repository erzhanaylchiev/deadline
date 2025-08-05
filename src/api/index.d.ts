export interface Root2 {
  _id: string;
  message: string;
  author: string;
  datetime: string;
}

export type Root = Root2[];

export namespace Product {
  export type GetProductRes = Root;
  export type CreateProductReq = Omit<Root2, "_id" | "datetime">;
}
