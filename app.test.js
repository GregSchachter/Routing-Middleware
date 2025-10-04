const request = require("supertest");
const app = require("./app");
const items = require("./fakeDB");
const { exportAllDeclaration } = require("@babel/types");

test("post request adds to items", async () => {
  await request(app).post("/items?name=popsicle&price=1.45");
  await request(app).post("/items?name=cereal&price=3");
  expect(items).toEqual([
    { name: "popsicle", price: "1.45" },
    { name: "cereal", price: "3" },
  ]);
});

test("get request returns items", async () => {
  const res = await request(app).get("/items");
  expect(res.body).toEqual([
    { name: "popsicle", price: "1.45" },
    { name: "cereal", price: "3" },
  ]);
});

test("get name request returns only the right item", async () => {
  const res = await request(app).get("/items/popsicle");
  expect(res.body).toEqual({ name: "popsicle", price: "1.45" });
});

test("patch request edits the item", async () => {
  const res = await request(app).patch("/items/popsicle?name=pop&price=2.45");
  expect(res.body).toEqual({ Updated: { name: "pop", price: "2.45" } });
  expect(items).toEqual([
    { name: "pop", price: "2.45" },
    { name: "cereal", price: "3" },
  ]);
});

test("delete request deletes the item", async () => {
  const res = await request(app).delete("/items/pop");
  expect(res.body).toEqual({ Message: "Deleted" });
  expect(items).toEqual([{ name: "cereal", price: "3" }]);
});
