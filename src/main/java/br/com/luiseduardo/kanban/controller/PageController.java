package br.com.luiseduardo.kanban.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import ch.qos.logback.core.model.Model;
import jakarta.servlet.http.HttpSession;


@Controller
public class PageController {
    @GetMapping({"/login", "/"})
    public String login() {
        return "login";
    }

    @GetMapping("/home")
    public String home(HttpSession session, Model model){
        if (!usuarioAutenticado(session)) {
            return "redirect:/login";
        }
        return "home";
    }

    private boolean usuarioAutenticado(HttpSession session){
        return session.getAttribute("usuarioLogado") != null;
    }
}
