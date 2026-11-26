import json
from pathlib import Path
import re
import unicodedata

import numpy as np
from pypdf import PdfReader

root = Path("D:/B_IntroLA")
work = root / "temp/foundations_review"
clean = work / "final"
baseline = work / "baseline.txt"
figure_root = root / "figures"

def close(actual, expected):
    np.testing.assert_allclose(actual, expected, atol=1e-8, rtol=1e-8)

def verify_examples():
    A = np.array([[2, 1], [1, 2]])
    close(A @ [4, 3], [11, 10])
    close(np.linalg.solve([[0.0001, 1], [1, 1]], [1, 2]), [10000/9999, 9998/9999])
    close(np.array([[1, 1], [0, 1]]) @ [-2, 2], [0, 2])
    A = np.array([[1, 2, 3], [2, 1, 3], [0, 1, 1]])
    close(A @ [1, 2, 0], [5, 4, 2])
    close(A @ [0.5, 1.5, 0.5], [5, 4, 2])
    close(A @ [-1, -1, 1], [0, 0, 0])
    close([2, -1, -3] @ A, [0, 0, 0])
    close([2, -1, -3] @ np.array([5, 4, 3]), -3)
    A = np.array([[1, 0], [2, 1], [0, 3]])
    B = np.array([[2, 1, 4], [1, 1, 2]])
    close(B @ A, [[4, 13], [3, 7]])
    close(B @ (A @ [2, 1]), [21, 13])
    close(np.array([[2, 1, 0], [1, 3, 1], [0, 1, 2]]) @ [[1, 0, 1], [0, 1, 0], [1, 1, 3]], [[2, 1, 2], [2, 4, 4], [2, 3, 6]])
    A = np.array([[2, 1, 1], [4, 3, 3], [8, 7, 9]])
    L = np.array([[1, 0, 0], [2, 1, 0], [4, 3, 1]])
    U = np.array([[2, 1, 1], [0, 1, 1], [0, 0, 2]])
    close(L @ U, A)
    close(A @ [[1, 2], [2, 0], [3, 1]], [[7, 5], [19, 11], [49, 25]])
    close(np.array([[0, 2], [1, 3]]) @ [1, 2], [4, 7])
    close(2*np.array([1, -1, 0])+[0, 1, -1], [2, -1, -1])
    B = np.array([[1, 2, 3], [2, 4, 6]])
    close(B @ [[-2, -3], [1, 0], [0, 1]], np.zeros((2, 2)))
    close(B.T @ [2, -1], np.zeros(3))
    M = np.array([[1, 1, 0], [0, 0, 1]])
    P = np.diag([2, 1, 1])
    S = np.diag([1, 2])
    close(np.linalg.solve(S, M @ P) @ [1, 2, 4], [4, 2])
    P = np.array([[1, 1], [0, 1]])
    close(np.linalg.solve(P, np.diag([2, 1]) @ P) @ [2, 1], [5, 1])
    C = np.array([[2, 1, 3], [1, -1, 2], [3, 2, -1]])
    close(np.linalg.det(C), 16)
    close(np.linalg.det([[1, -1, 2], [0, 1, -1/3], [0, 0, -16/3]]), -16/3)
    for k in range(8):
        close(np.linalg.matrix_power([[.75,.25],[.25,.75]], k) @ [8, 0], [4+4*2**-k, 4-4*2**-k])
        close(np.linalg.matrix_power([[1,1],[0,1]], k) @ [0, 1], [k, 1])
    d = np.array([1, 2])
    v = np.array([4, 3])
    p = (d @ v)/(d @ d) * d
    close(p, [2, 4])
    close(d @ (v-p), 0)
    y = np.array([1,2,2,4])
    X = np.array([[1,t] for t in range(4)])
    coeffs = np.linalg.lstsq(X,y,rcond=None)[0]
    close(coeffs, [.9,.9])
    close(y-X@coeffs, [.1,.2,-.7,.4])
    close(np.linalg.norm(y-X@coeffs)**2, .70)
    close(np.linalg.norm(y-X@[.9,1])**2, .84)
    close(np.linalg.norm(y-y.mean())**2, 4.75)
    A = np.array([[1,1],[0,1],[1,0]])
    close(A.T @ (np.array([1,2,3])-A@[5/3,2/3]), [0,0])
    close(np.array([[3,1],[1,3]]) @ [1.5,.5], [5,3])
    R = np.array([[np.sqrt(6),2*np.sqrt(6)],[2,-1]])/np.sqrt(5)
    close(R.T @ R, [[2,2],[2,5]])
    close(R.T @ R @ [1,-1], [0,-3])
    A = np.array([[1,1,0],[0,1,1]])
    U,s,Vt = np.linalg.svd(A)
    close(s, [np.sqrt(3),1])
    close(A @ [2,1,0], [3,1])
    close(np.linalg.norm(A-s[0]*np.outer(U[:,0],Vt[0]),"fro"), 1)
    A = np.array([[1,1],[0,0]])
    b = np.array([2,1])
    x = np.linalg.pinv(A) @ b
    close(x, [1,1])
    close(A @ x, [2,0])
    close(b-A@x, [0,1])
    X = np.column_stack([np.arange(4), y])
    S = np.cov(X,rowvar=False)
    close(S, [[5/3, 3/2], [3/2, 19/12]])
    lambdas, eigenvectors = np.linalg.eigh(S)
    q = eigenvectors[:, -1]
    if q[0] < 0:
        q = -q
    centered = X[2]-X.mean(axis=0)
    score = centered @ q
    close(score, .1841232195357048)
    close(X.mean(axis=0)+q*score, [1.6319899642284985,2.3783744885682236])
    close((centered-score*q) @ q, 0)
    close(np.cov(X * [12,1],rowvar=False), [[240,18],[18,19/12]])
    close(np.linalg.solve([[5,4],[4,5]], [9,9]), [1,1])
    close(np.array([2,1,0]) @ [[1,2],[0,-1],[2,1]] + [1,-1], [3,2])

def normalized(text):
    return re.sub(r"[\s\W_]+", "", unicodedata.normalize("NFKC", str(text))).casefold()

def check_forbidden(text):
    cleaned = normalized(text)
    for word in ["gpt61sol", "openai", "codex", "编写说明", "动手核对", "章末练习", "作为练习"]:
        assert word not in cleaned, word

def log_metrics(path):
    log = path.read_text(encoding="utf-8", errors="replace")
    overs = re.findall(r"Overfull \\[hv]box \(([0-9.]+)pt", log)
    return {
        "errors": len(re.findall(r"^!", log, re.M)),
        "undefined": len(re.findall(r"undefined", log, re.I)),
        "missing": log.count("Missing character"),
        "overfull": len(overs),
        "maximum": max(map(float, overs), default=0),
        "pages": int(re.search(r"Output written on .*?\((\d+) pages?\)", log).group(1)),
    }

def verify_pdf():
    chapters = sorted((root/"chapters").glob("part_*/*.tex"))
    body = "\n".join(f.read_text(encoding="utf-8") for f in chapters)
    assert len(chapters) == body.count(r"\chapter{") == body.count(r"\begin{quote}") == 16
    assert body.count(r"\begin{figure}[H]") == 56
    sources = "\n".join(f.read_text(encoding="utf-8") for f in [root/"main.tex",*sorted((root/"chapters").rglob("*.tex")),*sorted(figure_root.rglob("*.tex"))])
    check_forbidden(sources)
    for path in ("main.out","main.toc"):
        check_forbidden((clean/path).read_text(encoding="utf-8"))
    for fig in ["pseudoinverse_residual","pca_score_route"]:
        assert rf"\cref{{fig:{fig}}}" in body and rf"\label{{fig:{fig}}}" in body

    fls = (clean/"main.fls").read_text(encoding="utf-8").splitlines()
    deps = {p.resolve() for line in fls if line.startswith("INPUT ")
            for p in [Path(line[6:].strip('"'))] if p.suffix.lower()==".pdf"}
    figures = set(figure_root.rglob("*.pdf"))
    assert figures == {p for p in deps if p.is_relative_to(figure_root)}
    assert len(figures) == 57
    assert {p.with_suffix(".pdf") for p in figure_root.rglob("*.tex")} == figures
    assert all(f.suffix in {".pdf",".tex"} or f.name.endswith(".synctex.gz") for f in figure_root.rglob("*") if f.is_file())

    reader = PdfReader(clean/"main.pdf")
    poppler_text = (clean/"book.txt").read_text(encoding="utf-8")
    check_forbidden(poppler_text)
    check_forbidden(str(reader.metadata))
    outline = []
    def visit(items):
        for item in items:
            if isinstance(item,list):
                visit(item)
            else:
                outline.append((str(item.title), reader.get_destination_page_number(item)+1))
    visit(reader.outline)
    for title,page in outline:
        check_forbidden(title)
        assert 1 <= page <= len(reader.pages), (title, page)
    roots = dict((int(re.match(r"^(\d+)\s", title).group(1)),p)
                 for title,p in outline if re.match(r"^\d+\s", title))
    assert sorted(roots) == list(range(1,17)), roots
    assert [p for t,p in outline if "进一步阅读的方向" in t] == [len(reader.pages)-1]
    assert not any(t.startswith("16.7") for t,_ in outline)
    for page in reader.pages:
        for annotation in page.get("/Annots", []):
            annot = annotation.get_object()
            action = annot.get("/A")
            check_forbidden(" ".join(str(annot.get(k,"")) for k in ["/Contents","/T","/Subj"]) + " " + str(action.get("/URI","") if action else ""))
    assert len(reader.pages[-2].images) == 0
    pages = poppler_text.split("\f")[:-1]
    assert "进一步阅读的方向" in normalized(pages[-2])
    assert "Keep Exploring" in pages[-1]
    checks = [log_metrics(clean/f"pass{i}.log") for i in range(1,4)]
    assert checks[-1]["errors"] == checks[-1]["undefined"] == checks[-1]["missing"] == 0, checks
    assert checks[-1]["maximum"] < 5, checks
    assert not re.search(r"multiply defined|rerun to get cross-references", (clean/"pass3.log").read_text(encoding="utf-8"), re.I)
    (work/"results.json").write_text(json.dumps({
        "pages":len(pages), "chapter_starts":roots, "outline":outline, "logs":checks,
        "reading_page":len(pages)-1,"figures":len(figures)-1,
        "empty_pdf_pages":[i+1 for i, page in enumerate(pages) if len(page.strip())<5]
    },ensure_ascii=False,indent=2),encoding="utf-8")

verify_examples()
print("Numerical checkpoints passed for all 16 chapters.")
verify_pdf()
print("PDF structure, metadata, figure dependencies, and XeLaTeX logs passed.")

