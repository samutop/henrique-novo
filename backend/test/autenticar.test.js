import test from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { autenticar } from "../src/middlewares/autenticar.js";

const segredo = "segredo-de-teste-nao-usado-em-producao";
process.env.JWT_SECRET = segredo;

function requisicao(authorization) {
  return { headers: authorization ? { authorization } : {} };
}

function resposta() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("aceita JWT válido e anexa o usuário à requisição", () => {
  const token = jwt.sign({ nome: "Henrique" }, segredo, { subject: "usuario-1" });
  const req = requisicao(`Bearer ${token}`);
  const res = resposta();
  let chamouNext = false;

  autenticar(req, res, () => { chamouNext = true; });

  assert.equal(chamouNext, true);
  assert.equal(req.usuario.sub, "usuario-1");
  assert.equal(res.statusCode, 200);
});

test("rejeita token ausente com HTTP 401", () => {
  const res = resposta();
  let chamouNext = false;

  autenticar(requisicao(), res, () => { chamouNext = true; });

  assert.equal(chamouNext, false);
  assert.equal(res.statusCode, 401);
  assert.equal(res.body.erro, "Token ausente ou inválido");
});

test("rejeita JWT inválido com HTTP 401", () => {
  const res = resposta();
  let chamouNext = false;

  autenticar(requisicao("Bearer token-invalido"), res, () => { chamouNext = true; });

  assert.equal(chamouNext, false);
  assert.equal(res.statusCode, 401);
  assert.equal(res.body.erro, "Token inválido ou expirado");
});
