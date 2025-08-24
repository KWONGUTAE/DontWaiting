import { MenuItem } from './shop/inputInformationOfShopType';

export interface ReservationResponse {
  id: number,
  shop_name: string,
  shop_district: string,
  shop_category: string,
  date: Date,
  table_number: number,
  stay_time: number,
  members: number,
  menus: [MenuItem],
}

export interface Reservation {
  shopName: string,
  shopDistrict: string,
  shopCategory: string,
  date: Date,
  tableNumber: number,
  stayTime: number,
  members: number,
  menus: [MenuItem],
}

export interface PaymentDetailResponse {
  id: number,
  pay_or_use: boolean,
  shopImage: string,
  shopName: string,
  price: string,
  payDate: Date,
  reservationDate: Date,
}

export interface PaymentDetail {
  id: number,
  pay_or_use: boolean,
  shopImage: string,
  shopName: string,
  price: string,
  payDate: Date,
  reservationDate: Date,
}
