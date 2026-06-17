using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using log4net;

namespace FTR.Ado.DataAccess
{
    public class ReplaceSymbols
    {
        ILog _logger = LogManager.GetLogger("ReplaceSymbols");

        public string ReplaceHTMLSymbol(string HTMLContent)
        {

            _logger.Info("---------ReplaceHTMLSymbol()-- Starts ------------");
            try
            {
                string _input = HTMLContent;

                #region Set1
                _input = _input.Replace("&", "&amp;");
                _input = _input.Replace("<", "&lt;");
                _input = _input.Replace(">", "&gt;");
                _input = _input.Replace("¡", "&iexcl;");
                _input = _input.Replace("¢", "&cent;");
                _input = _input.Replace("£", "&pound;");
                _input = _input.Replace("¤", "&curren;");
                _input = _input.Replace("¥", "&yen;");
                _input = _input.Replace("¦", "&brvbar;");
                _input = _input.Replace("§", "&sect;");
                _input = _input.Replace("¨", "&uml;");
                _input = _input.Replace("©", "&copy;");
                _input = _input.Replace("ª", "&ordf;");
                _input = _input.Replace("«", "&laquo;");
                _input = _input.Replace("¬", "&not;");
                _input = _input.Replace("®", "&reg;");
                _input = _input.Replace("¯", "&macr;");
                _input = _input.Replace("°", "&deg;");
                _input = _input.Replace("±", "&plusmn;");
                _input = _input.Replace("²", "&sup2;");
                _input = _input.Replace("³", "&sup3;");
                _input = _input.Replace("´", "&acute;");
                _input = _input.Replace("µ", "&micro;");
                _input = _input.Replace("¶", "&para;");
                _input = _input.Replace("·", "&middot;");
                _input = _input.Replace("¸", "&cedil;");
                _input = _input.Replace("¹", "&sup1;");
                _input = _input.Replace("º", "&ordm;");
                _input = _input.Replace("»", "&raquo;");
                _input = _input.Replace("¼", "&frac14;");
                _input = _input.Replace("½", "&frac12;");
                _input = _input.Replace("¾", "&frac34;");
                _input = _input.Replace("¿", "&iquest;");
                _input = _input.Replace("À", "&Agrave;");
                _input = _input.Replace("Á", "&Aacute;");
                _input = _input.Replace("Â", "&Acirc;");
                _input = _input.Replace("Ã", "&Atilde;");
                _input = _input.Replace("Ä", "&Auml;");
                _input = _input.Replace("Å", "&Aring;");
                _input = _input.Replace("Æ", "&AElig;");
                _input = _input.Replace("Ç", "&Ccedil;");
                _input = _input.Replace("È", "&Egrave;");
                _input = _input.Replace("É", "&Eacute;");
                _input = _input.Replace("Ê", "&Ecirc;");
                _input = _input.Replace("Ë", "&Euml;");
                _input = _input.Replace("Ì", "&Igrave;");
                _input = _input.Replace("Í", "&Iacute;");
                _input = _input.Replace("Î", "&Icirc;");
                _input = _input.Replace("Ï", "&Iuml;");
                _input = _input.Replace("Ð", "&ETH;");
                _input = _input.Replace("Ñ", "&Ntilde;");
                _input = _input.Replace("Ò", "&Ograve;");
                _input = _input.Replace("Ó", "&Oacute;");
                _input = _input.Replace("Ô", "&Ocirc;");
                _input = _input.Replace("Õ", "&Otilde;");
                _input = _input.Replace("Ö", "&Ouml;");
                _input = _input.Replace("×", "&times;");
                _input = _input.Replace("Ø", "&Oslash;");
                _input = _input.Replace("Ù", "&Ugrave;");
                _input = _input.Replace("Ú", "&Uacute;");
                _input = _input.Replace("Û", "&Ucirc;");
                _input = _input.Replace("Ü", "&Uuml;");
                _input = _input.Replace("Ý", "&Yacute;");
                _input = _input.Replace("Þ", "&THORN;");
                _input = _input.Replace("ß", "&szlig;");
                _input = _input.Replace("à", "&agrave;");
                _input = _input.Replace("á", "&aacute;");
                _input = _input.Replace("â", "&acirc;");
                _input = _input.Replace("ã", "&atilde;");
                _input = _input.Replace("ä", "&auml;");
                _input = _input.Replace("å", "&aring;");
                _input = _input.Replace("æ", "&aelig;");
                _input = _input.Replace("ç", "&ccedil;");
                _input = _input.Replace("è", "&egrave;");
                _input = _input.Replace("é", "&eacute;");
                _input = _input.Replace("ê", "&ecirc;");
                _input = _input.Replace("ë", "&euml;");
                _input = _input.Replace("ì", "&igrave;");
                _input = _input.Replace("í", "&iacute;");
                _input = _input.Replace("î", "&icirc;");
                _input = _input.Replace("ï", "&iuml;");
                _input = _input.Replace("ð", "&eth;");
                _input = _input.Replace("ñ", "&ntilde;");
                _input = _input.Replace("ò", "&ograve;");
                _input = _input.Replace("ó", "&oacute;");
                _input = _input.Replace("ô", "&ocirc;");
                _input = _input.Replace("õ", "&otilde;");
                _input = _input.Replace("ö", "&ouml;");
                _input = _input.Replace("÷", "&divide;");
                _input = _input.Replace("ø", "&oslash;");
                _input = _input.Replace("ù", "&ugrave;");
                _input = _input.Replace("ú", "&uacute;");
                _input = _input.Replace("û", "&ucirc;");
                _input = _input.Replace("ü", "&uuml;");
                _input = _input.Replace("ý", "&yacute;");
                _input = _input.Replace("þ", "&thorn;");
                _input = _input.Replace("ÿ", "&yuml;");
                _input = _input.Replace("ƒ", "&fnof;");
                _input = _input.Replace("Α", "&Alpha;");
                _input = _input.Replace("Β", "&Beta;");
                _input = _input.Replace("Γ", "&Gamma;");
                _input = _input.Replace("Δ", "&Delta;");
                _input = _input.Replace("Ε", "&Epsilon;");
                _input = _input.Replace("Ζ", "&Zeta;");
                _input = _input.Replace("Η", "&Eta;");
                _input = _input.Replace("Θ", "&Theta;");
                _input = _input.Replace("Ι", "&Iota;");
                _input = _input.Replace("Κ", "&Kappa;");
                _input = _input.Replace("Λ", "&Lambda;");
                _input = _input.Replace("Μ", "&Mu;");
                _input = _input.Replace("Ν", "&Nu;");
                _input = _input.Replace("Ξ", "&Xi;");
                _input = _input.Replace("Ο", "&Omicron;");
                _input = _input.Replace("Π", "&Pi;");
                _input = _input.Replace("Ρ", "&Rho;");
                _input = _input.Replace("Σ", "&Sigma;");
                _input = _input.Replace("Τ", "&Tau;");
                _input = _input.Replace("Υ", "&Upsilon;");
                _input = _input.Replace("Φ", "&Phi;");
                _input = _input.Replace("Χ", "&Chi;");
                _input = _input.Replace("Ψ", "&Psi;");
                _input = _input.Replace("Ω", "&Omega;");
                _input = _input.Replace("α", "&alpha;");
                _input = _input.Replace("β", "&beta;");
                _input = _input.Replace("γ", "&gamma;");
                _input = _input.Replace("δ", "&delta;");
                _input = _input.Replace("ε", "&epsilon;");
                _input = _input.Replace("ζ", "&zeta;");
                _input = _input.Replace("η", "&eta;");
                _input = _input.Replace("θ", "&theta;");
                _input = _input.Replace("ι", "&iota;");
                _input = _input.Replace("κ", "&kappa;");
                _input = _input.Replace("λ", "&lambda;");
                _input = _input.Replace("μ", "&mu;");
                _input = _input.Replace("ν", "&nu;");
                _input = _input.Replace("ξ", "&xi;");
                _input = _input.Replace("ο", "&omicron;");
                _input = _input.Replace("π", "&pi;");
                _input = _input.Replace("ρ", "&rho;");
                _input = _input.Replace("ς", "&sigmaf;");
                _input = _input.Replace("σ", "&sigma;");
                _input = _input.Replace("τ", "&tau;");
                _input = _input.Replace("υ", "&upsilon;");
                _input = _input.Replace("φ", "&phi;");
                _input = _input.Replace("χ", "&chi;");
                _input = _input.Replace("ψ", "&psi;");
                _input = _input.Replace("ω", "&omega;");
                _input = _input.Replace("ϑ", "&thetasym;");
                _input = _input.Replace("ϒ", "&upsih;");
                _input = _input.Replace("ϖ", "&piv;");
                #endregion

                #region Set2
                _input = _input.Replace("•", "&bull;");
                _input = _input.Replace("…", "&hellip;");
                _input = _input.Replace("′", "&prime;");
                _input = _input.Replace("″", "&Prime;");
                _input = _input.Replace("‾", "&oline;");
                _input = _input.Replace("⁄", "&frasl;");
                _input = _input.Replace("℘", "&weierp;");
                _input = _input.Replace("ℑ", "&image;");
                _input = _input.Replace("ℜ", "&real;");
                _input = _input.Replace("™", "&trade;");
                _input = _input.Replace("ℵ", "&alefsym;");
                _input = _input.Replace("←", "&larr;");
                _input = _input.Replace("↑", "&uarr;");
                _input = _input.Replace("→", "&rarr;");
                _input = _input.Replace("↓", "&darr;");
                _input = _input.Replace("↔", "&harr;");
                _input = _input.Replace("↵", "&crarr;");
                _input = _input.Replace("⇐", "&lArr;");
                _input = _input.Replace("⇑", "&uArr;");
                _input = _input.Replace("⇒", "&rArr;");
                _input = _input.Replace("⇓", "&dArr;");
                _input = _input.Replace("⇔", "&hArr;");
                _input = _input.Replace("∀", "&forall;");
                _input = _input.Replace("∂", "&part;");
                _input = _input.Replace("∃", "&exist;");
                _input = _input.Replace("∅", "&empty;");
                _input = _input.Replace("∇", "&nabla;");
                _input = _input.Replace("∈", "&isin;");
                _input = _input.Replace("∉", "&notin;");
                _input = _input.Replace("∋", "&ni;");
                _input = _input.Replace("∏", "&prod;");
                _input = _input.Replace("∑", "&sum;");
                _input = _input.Replace("−", "&minus;");
                _input = _input.Replace("∗", "&lowast;");
                _input = _input.Replace("√", "&radic;");
                _input = _input.Replace("∝", "&prop;");
                _input = _input.Replace("∞", "&infin;");
                _input = _input.Replace("∠", "&ang;");
                _input = _input.Replace("∧", "&and;");
                _input = _input.Replace("∨", "&or;");
                _input = _input.Replace("∩", "&cap;");
                _input = _input.Replace("∪", "&cup;");
                _input = _input.Replace("∫", "&int;");
                _input = _input.Replace("∴", "&there4;");
                _input = _input.Replace("∼", "&sim;");
                _input = _input.Replace("≅", "&cong;");
                _input = _input.Replace("≈", "&asymp;");
                _input = _input.Replace("≠", "&ne;");
                _input = _input.Replace("≡", "&equiv;");
                _input = _input.Replace("≤", "&le;");
                _input = _input.Replace("≥", "&ge;");
                _input = _input.Replace("⊂", "&sub;");
                _input = _input.Replace("⊃", "&sup;");
                _input = _input.Replace("⊄", "&nsub;");
                _input = _input.Replace("⊆", "&sube;");
                _input = _input.Replace("⊇", "&supe;");
                _input = _input.Replace("⊕", "&oplus;");
                _input = _input.Replace("⊗", "&otimes;");
                _input = _input.Replace("⊥", "&perp;");
                _input = _input.Replace("⋅", "&sdot;");
                _input = _input.Replace("⌈", "&lceil;");
                _input = _input.Replace("⌉", "&rceil;");
                _input = _input.Replace("⌊", "&lfloor;");
                _input = _input.Replace("⌋", "&rfloor;");
                _input = _input.Replace("〈", "&lang;");
                _input = _input.Replace("〉", "&rang;");
                _input = _input.Replace("◊", "&loz;");
                _input = _input.Replace("♠", "&spades;");
                _input = _input.Replace("♣", "&clubs;");
                _input = _input.Replace("♥", "&hearts;");
                _input = _input.Replace("♦", "&diams;");
                #endregion

                _logger.Info("---------ReplaceHTMLSymbol()-- Ends ------------");
                return _input;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ReplaceHTMLSymbol()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }
    }
}
