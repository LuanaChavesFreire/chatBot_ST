import { jest } from "@jest/globals";

jest.unstable_mockModule("../config/gemini.js", () => ({
    model: {
        generateContent: jest.fn(() => ({
            candidates: [{
                content: {
                    parts: [{ text: "Olá! Como posso ajudar?" }]
                }
            }]
        }))
    },
    SYSTEM_PROMPT: "prompt de teste"
}));

jest.unstable_mockModule("../models/message.js", () => {
    const saveMock = jest.fn().mockResolvedValue({});
    const MessageMock = jest.fn().mockImplementation(() => ({ save: saveMock }));
    MessageMock.saveMock = saveMock;
    return { default: MessageMock };
});

jest.unstable_mockModule("../models/user.js", () => ({
    default: {
        find: jest.fn().mockResolvedValue([]),
        findOne: jest.fn().mockResolvedValue(null),
    }
}));

let app, request, MessageMock, model;

beforeAll(async () => {
    app = (await import("../app.js")).default;
    request = (await import("supertest")).default;
    MessageMock = (await import("../models/message.js")).default;
    model = (await import("../config/gemini.js")).model;
});

describe("POST /chat - sendMessage", () => {

    beforeEach(() => jest.clearAllMocks());

    test("TU-001 | mensagem válida → retorna success: true e reply", async () => {
        const res = await request(app)
            .post("/chat")
            .send({ message: "oi", conversationId: "conv-1", userId: "user-1" });

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body).toHaveProperty("reply");
        expect(typeof res.body.reply).toBe("string");
        expect(res.body).toHaveProperty("conversationId", "conv-1");
    });

    test("TU-002 | message vazio → retorna success: false sem chamar o Gemini", async () => {
        const res = await request(app)
            .post("/chat")
            .send({ message: "", conversationId: "conv-1", userId: "user-1" });

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(false);
        expect(model.generateContent).not.toHaveBeenCalled();
    });

    test("TU-003 | falha no Gemini → retorna success: false com error", async () => {
        model.generateContent.mockRejectedValueOnce(new Error("API indisponível"));

        const res = await request(app)
            .post("/chat")
            .send({ message: "oi", conversationId: "conv-err", userId: "user-1" });

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(false);
        expect(res.body.error).toMatch(/API indisponível/i);
    });

    test("TU-004 | deve salvar mensagem do usuário e do model no banco", async () => {
        await request(app)
            .post("/chat")
            .send({ message: "oi", conversationId: "conv-2", userId: "user-2" });

        expect(MessageMock).toHaveBeenCalledTimes(2);
        expect(MessageMock).toHaveBeenNthCalledWith(1,
            expect.objectContaining({ role: "user", content: "oi" })
        );
        expect(MessageMock).toHaveBeenNthCalledWith(2,
            expect.objectContaining({ role: "model" })
        );
    });

    test("TU-005 | falha ao salvar no banco → retorna success: false", async () => {
        MessageMock.mockImplementationOnce(() => ({
            save: jest.fn().mockRejectedValue(new Error("Erro no MongoDB"))
        }));

        const res = await request(app)
            .post("/chat")
            .send({ message: "oi", conversationId: "conv-db-err", userId: "user-1" });

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(false);
    });
});
