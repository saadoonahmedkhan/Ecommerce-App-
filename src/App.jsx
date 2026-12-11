import { Avatar, AvatarImage } from "./components/ui/avatar";
import { Button } from "./components/ui/button";
import { ButtonGroup } from "./components/ui/button-group";
import { Dialog, DialogTrigger } from "./components/ui/dialog";
import "./index.css";
export default function App() {
  return (
    <div className="mx-40">
      <SearchBar />
      <ProductSection />
    </div>
  );
}
const SearchBar = () => {
  return (
    <div className="flex flex-row justify-between items-center m-5 pb-5 border-b border-b-gray-300">
      <ul
        className="
      list justify-between items-center h-10 w-full"
      >
        <img src="/public/images/logo.svg" alt="Logo" />
        <li className="text-gray-500">Colllections</li>
        <li className="text-gray-500">Men</li>
        <li className="text-gray-500">Women</li>
        <li className="text-gray-500">About</li>
        <li className="text-gray-500">Contact</li>
      </ul>
      <ul className="list justify-end items-center h-10 w-full">
        <img
          src="/public/images/icon-cart.svg"
          className="h-fit w-fit"
          alt="Cart"
        />
        <Avatar className="hover:outline hover:outline-orange-500 mx-5">
          <AvatarImage src="/public/images/image-avatar.png" />
        </Avatar>
      </ul>
    </div>
  );
};
const ProductSection = () => {
  return (
    <Dialog className="mt-20 flex flex-row m-5 min-h-150">
      <div className="container">
        <DialogTrigger asChild>
          <img
            src="/public/images/image-product-1.jpg"
            className="rounded-xl"
            alt=""
          />
        </DialogTrigger>
        <ul className="list h-25 w-full justify-between items-center mt-3">
          <img
            src="/public/images/image-product-2-thumbnail.jpg"
            alt="image-product-2 thumbnail"
            className="rounded-xl h-full"
          />
          <img
            src="/public/images/image-product-3-thumbnail.jpg"
            alt="image-product-3 thumbnail"
            className="rounded-xl h-full"
          />
          <img
            src="/public/images/image-product-4-thumbnail.jpg"
            alt="image-product-4 thumbnail"
            className="rounded-xl h-full"
          />
          <img
            src="/public/images/image-product-4-thumbnail.jpg"
            alt="image-product-4 thumbnail"
            className="rounded-xl h-full"
          />
        </ul>
      </div>
      <div className="container self-stretch flex flex-col justify-center ml-20 gap-5">
        <h3 className="text-sm text-gray-500 uppercase font-semibold">
          Sneaker Company
        </h3>
        <h1 className="text-4xl font-bold">Fall Limited Edition Sneakers</h1>
        <p className="text-gray-500 mt-3">
          These low profile sneakers are your perfect casual wear
          companion.Feature a durable rubber outer sole they'll withstand
          everything the weather can offer.{" "}
        </p>
        <div className="flex flex-row gap-2">
          <span className="font-bold text-3xl">$125.00</span>
          <span className="flex justify-center items-center bg-black px-3 text-bold text-white rounded-xl bg-black">
            50%
          </span>
        </div>
        <span className="block line-through font-semibold text-gray-500">
          $250.00
        </span>
        <div className="flex flex-row gap-3">
          <ButtonGroup className="w-28 py-1 flex flex-row justify-between items-center rounded-md bg-gray-100">
            <Button className="bg-transparent">
              <img src="/public/images/icon-plus.svg" alt="" />
            </Button>
            <span className="font-semibold">0</span>
            <Button className="bg-transparent">
              <img src="/public/images/icon-plus.svg" alt="" />
            </Button>
          </ButtonGroup>
          <Button className="w-1/2 h-10">Add to cart</Button>
        </div>
      </div>
    </Dialog>
  );
};
