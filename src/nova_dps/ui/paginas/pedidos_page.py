from PySide6.QtWidgets import QWidget, QVBoxLayout, QHBoxLayout, QHeaderView, QTableWidgetItem, QAbstractItemView, QFrame
from qfluentwidgets import (
    TableWidget, PrimaryPushButton, PushButton, LineEdit, ComboBox,
    FluentIcon as FIF, TitleLabel, SubtitleLabel, CaptionLabel, BodyLabel, InfoBar, InfoBarPosition, CardWidget
)
from src.nova_dps.services.crud_service import CrudService
from src.nova_dps.services.recomendacao_service import RecomendacaoService

class PedidosPage(QWidget):
    def __init__(self, parent=None):
        super().__init__(parent=parent)
        self.setObjectName("PedidosPage")
        self.recomendacao_atual = None
        self.init_ui()

    def init_ui(self):
        layout = QVBoxLayout(self)
        layout.setContentsMargins(36, 24, 36, 24)
        layout.setSpacing(16)

        title = TitleLabel("Ordens de Serviço e Chamados (Pedidos)", self)
        subtitle = CaptionLabel("Controle de fluxo técnico e recomendação automática de reparos", self)
        layout.addWidget(title)
        layout.addWidget(subtitle)

        form_row = QHBoxLayout()
        form_row.setSpacing(10)

        self.cb_clientes = ComboBox(self)
        self.cb_clientes.setPlaceholderText("Selecione o Cliente")

        self.cb_tipo = ComboBox(self)
        self.cb_tipo.addItems(["Notebook", "Desktop", "Servidor", "Monitor"])

        self.txt_modelo = LineEdit(self)
        self.txt_modelo.setPlaceholderText("Marca e Modelo (ex: Dell Inspiron 15)")

        self.txt_falha = LineEdit(self)
        self.txt_falha.setPlaceholderText("Defeito Relatado (ex: bateria não carrega)")
        self.txt_falha.textChanged.connect(self.ao_digitar_falha)

        self.btn_recomendar = PushButton(FIF.SEARCH, "Sugerir Reparo", self)
        self.btn_recomendar.clicked.connect(self.executar_recomendacao)

        self.btn_salvar = PrimaryPushButton(FIF.ADD, "Abrir Nova OS", self)
        self.btn_salvar.clicked.connect(self.salvar_pedido)

        form_row.addWidget(self.cb_clientes, 2)
        form_row.addWidget(self.cb_tipo, 1)
        form_row.addWidget(self.txt_modelo, 2)
        form_row.addWidget(self.txt_falha, 2)
        form_row.addWidget(self.btn_recomendar, 1)
        form_row.addWidget(self.btn_salvar, 1)
        layout.addLayout(form_row)

        self.card_rec = CardWidget(self)
        rec_layout = QVBoxLayout(self.card_rec)
        rec_layout.setContentsMargins(16, 12, 16, 12)
        rec_layout.setSpacing(6)

        header_rec = QHBoxLayout()
        self.lbl_rec_titulo = SubtitleLabel("Sistema de Recomendação Automática de Reparo", self.card_rec)
        header_rec.addWidget(self.lbl_rec_titulo)
        header_rec.addStretch()
        rec_layout.addLayout(header_rec)

        self.lbl_rec_detalhes = BodyLabel(
            "Digite o equipamento e a falha acima para consultar automaticamente o catálogo técnico e regras de manutenção.",
            self.card_rec
        )
        self.lbl_rec_detalhes.setWordWrap(True)
        rec_layout.addWidget(self.lbl_rec_detalhes)

        self.lbl_rec_estimativa = CaptionLabel("", self.card_rec)
        rec_layout.addWidget(self.lbl_rec_estimativa)

        layout.addWidget(self.card_rec)

        self.tabela = TableWidget(self)
        self.tabela.setBorderVisible(True)
        self.tabela.setBorderRadius(8)
        self.tabela.setEditTriggers(QAbstractItemView.NoEditTriggers)
        self.tabela.setColumnCount(7)
        self.tabela.setHorizontalHeaderLabels([
            "ID OS (Fixo)", "Cliente", "Tipo", "Modelo", "Reparo Recomendado", "Status", "Data Entrada"
        ])
        self.tabela.horizontalHeader().setSectionResizeMode(QHeaderView.Stretch)
        layout.addWidget(self.tabela)

        self.carregar_clientes_combo()
        self.carregar_pedidos()

    def carregar_clientes_combo(self):
        self.cb_clientes.clear()
        clientes = CrudService.listar_clientes()
        self.clientes_map = {}
        for c in clientes:
            texto = f"#{c['id_cliente']} - {c['nome']}"
            self.cb_clientes.addItem(texto)
            self.clientes_map[texto] = c['id_cliente']

    def ao_digitar_falha(self, texto):
        if len(texto.strip()) >= 5:
            self.executar_recomendacao()

    def executar_recomendacao(self):
        tipo = self.cb_tipo.currentText()
        modelo = self.txt_modelo.text().strip()
        falha = self.txt_falha.text().strip()

        if not falha:
            return

        rec = RecomendacaoService.obter_recomendacao(tipo, modelo, falha)
        self.recomendacao_atual = rec

        pecas_txt = ""
        if rec.get("pecas_recomendadas"):
            nomes_p = [f"{p['peca_id']} ({p['nome']})" for p in rec["pecas_recomendadas"]]
            pecas_txt = " · Peças sugeridas: " + ", ".join(nomes_p)

        self.lbl_rec_titulo.setText(f"Diagnóstico: {rec['categoria_defeito']} (Componente: {rec['componente_afetado']})")
        self.lbl_rec_detalhes.setText(
            f"Reparo recomendado: {rec['tipo_reparo']}. {rec['solucao_recomendada']}{pecas_txt}"
        )
        self.lbl_rec_estimativa.setText(
            f"Estimativa Técnica: R$ {rec['valor_estimado_mao_de_obra']:.2f} de mão de obra · Prazo estimado: {rec['prazo_estimado_dias']} dia(s) · {rec['orientacao_preventiva']}"
        )

    def salvar_pedido(self):
        cliente_txt = self.cb_clientes.currentText()
        tipo = self.cb_tipo.currentText()
        modelo = self.txt_modelo.text().strip()
        falha = self.txt_falha.text().strip()

        if cliente_txt and modelo and falha:
            id_cliente = self.clientes_map.get(cliente_txt)
            if id_cliente:
                if not self.recomendacao_atual:
                    self.recomendacao_atual = RecomendacaoService.obter_recomendacao(tipo, modelo, falha)
                
                CrudService.salvar_pedido(id_cliente, tipo, modelo, falha, "Pendente", self.recomendacao_atual)
                self.txt_modelo.clear()
                self.txt_falha.clear()
                self.recomendacao_atual = None
                self.lbl_rec_titulo.setText("Sistema de Recomendação Automática de Reparo")
                self.lbl_rec_detalhes.setText(
                    "Ordem registrada com sucesso no banco de dados MongoDB. Digite novo chamado para nova recomendação."
                )
                self.lbl_rec_estimativa.setText("")
                self.carregar_pedidos()
                InfoBar.success(
                    title="Ordem de Serviço Aberta no MongoDB!",
                    content=f"Equipamento {modelo} registrado com sucesso para {cliente_txt}!",
                    orient=InfoBarPosition.TOP,
                    duration=3000,
                    parent=self
                )

    def carregar_pedidos(self):
        pedidos = CrudService.listar_pedidos()
        self.tabela.setRowCount(len(pedidos))
        for row_idx, p in enumerate(pedidos):
            self.tabela.setItem(row_idx, 0, QTableWidgetItem(f"#{p['id_pedido']}"))
            self.tabela.setItem(row_idx, 1, QTableWidgetItem(str(p['cliente'])))
            self.tabela.setItem(row_idx, 2, QTableWidgetItem(str(p['tipo_equipamento'])))
            self.tabela.setItem(row_idx, 3, QTableWidgetItem(str(p['modelo_equipamento'])))
            self.tabela.setItem(row_idx, 4, QTableWidgetItem(str(p.get('tipo_reparo') or p.get('categoria_defeito') or '-')))
            
            cb_status = ComboBox(self)
            cb_status.addItems(["Pendente", "Em Andamento", "Finalizado"])
            
            status_banco = str(p['status_pedido'])
            if status_banco in ["Concluído", "Entregue", "Finalizado"]:
                cb_status.setCurrentText("Finalizado")
            elif status_banco in ["Em Andamento", "Em Manutenção", "Em Análise"]:
                cb_status.setCurrentText("Em Andamento")
            else:
                cb_status.setCurrentText("Pendente")

            cb_status.currentTextChanged.connect(
                lambda novo_st, id_p=p['id_pedido']: self.on_status_changed(id_p, novo_st)
            )
            self.tabela.setCellWidget(row_idx, 5, cb_status)

            self.tabela.setItem(row_idx, 6, QTableWidgetItem(str(p['data_abertura'])[:16]))

    def on_status_changed(self, id_pedido, novo_status):
        CrudService.atualizar_status_pedido(id_pedido, novo_status)
        InfoBar.info(
            title="Status Atualizado",
            content=f"Ordem #{id_pedido} alterada para '{novo_status}' no MongoDB.",
            orient=InfoBarPosition.TOP,
            duration=2000,
            parent=self
        )
