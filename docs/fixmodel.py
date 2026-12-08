# Лише метадані: невідомий розмір пакета (-1) -> 1. Ваги не змінюються.
import sys
from ai_edge_litert import schema_py_generated as S
src,dst=sys.argv[1:]
b=bytearray(open(src,'rb').read());m=S.Model.GetRootAsModel(b,0);n=0
for g in range(m.SubgraphsLength()):
    sg=m.Subgraphs(g)
    for k in range(sg.TensorsLength()):
        t=sg.Tensors(k);L=t.ShapeSignatureLength()
        if not L: continue
        # знайти позицію вектора shape_signature у файлі
        import flatbuffers
        off=flatbuffers.number_types.UOffsetTFlags.py_type(t._tab.Offset(18))
        base=t._tab.Vector(off);assert t._tab.VectorLen(off)==L
        sig=[t.ShapeSignature(j) for j in range(L)];sh=[t.Shape(j) for j in range(L)]
        for j in range(L):
            assert int.from_bytes(b[base+4*j:base+4*j+4],'little',signed=True)==sig[j]
            if sig[j]==-1:
                print(t.Name().decode()[:60],sig,sh) if n<4 else 0
                assert sh[j]>0; b[base+4*j:base+4*j+4]=sh[j].to_bytes(4,'little',signed=True);n+=1
open(dst,'wb').write(b);print('patched',n)
