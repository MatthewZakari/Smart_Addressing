import { Request, Response } from "express";
import * as service from "./address.service";

export const create = async (req: any, res: Response) => {
  const address = await service.createAddress(req.userId, req.body);
  res.json(address);
};

export const list = async (req: any, res: Response) => {
  const data = await service.getAddresses(req.userId);
  res.json(data);
};

export const getByCode = async (req: Request, res: Response) => {
  const data = await service.getByCode(req.params.code as string);
  res.json(data);
};
